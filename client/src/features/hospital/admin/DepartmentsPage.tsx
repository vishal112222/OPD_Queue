import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Stack,
  Alert,
  Avatar,
  InputAdornment,
  Switch,
  FormControlLabel,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import SearchIcon from "@mui/icons-material/Search";
import useAxios from "../../../api/useAxios";
import {
  getDepartments,
  createDepartment,
  updateDepartment,
  getDoctors,
  Department,
} from "../../../api/hospital";
import { LoadingState, ErrorState } from "../../../common/component/hospital/PageStates";

export default function DepartmentsPage() {
  const axios = useAxios();
  const [departments, setDepartments] = useState<Department[]>([]);
  const [doctorCounts, setDoctorCounts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", code: "" });
  const [submitError, setSubmitError] = useState("");

  const load = async () => {
    try {
      const [deptRes, docRes] = await Promise.all([getDepartments(axios), getDoctors(axios)]);
      setDepartments(deptRes.data);
      const counts: Record<string, number> = {};
      docRes.data.forEach((d) => {
        counts[d.departmentId] = (counts[d.departmentId] || 0) + 1;
      });
      setDoctorCounts(counts);
    } catch {
      setError("Failed to load departments");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [axios]);

  const openAdd = () => {
    setEditId(null);
    setForm({ name: "", code: "" });
    setSubmitError("");
    setModalOpen(true);
  };

  const openEdit = (dept: Department) => {
    setEditId(dept.id);
    setForm({ name: dept.name, code: dept.code });
    setSubmitError("");
    setModalOpen(true);
  };

  const handleSave = async () => {
    if (!form.name.trim() || !form.code.trim()) {
      setSubmitError("Name and code are required");
      return;
    }
    try {
      if (editId) {
        await updateDepartment(axios, editId, { name: form.name, code: form.code });
      } else {
        await createDepartment(axios, form);
      }
      setModalOpen(false);
      setLoading(true);
      await load();
    } catch {
      setSubmitError("Failed to save department");
    } finally {
      setLoading(false);
    }
  };

  const toggleActive = async (dept: Department) => {
    try {
      await updateDepartment(axios, dept.id, { isActive: !dept.isActive });
      await load();
    } catch {
      setError("Failed to toggle department status");
    }
  };

  if (loading && departments.length === 0) return <LoadingState />;
  if (error) return <ErrorState message={error} />;

  const filteredDepartments = departments.filter((dept) => {
    return (
      dept.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dept.code.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  const getDeptInitials = (name: string) => {
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <Box>
      {/* Header Panel */}
      <Box sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 2,
        mb: 4
      }}>
        <Box>
          <Typography variant="h3" fontWeight={800} color="#0F172A" sx={{ mb: 0.5, fontSize: "1.875rem" }}>
            Departments
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ fontSize: "0.875rem", color: "#64748B" }}>
            Manage clinical branches, edit codes, and toggle department status.
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={openAdd}
          sx={{
            bgcolor: "#0284C7",
            borderRadius: "10px",
            px: 2.5,
            py: 1.2,
            boxShadow: "0 4px 10px rgba(2, 132, 199, 0.15)",
            "&:hover": {
              bgcolor: "#0369A1",
            }
          }}
        >
          Add Department
        </Button>
      </Box>

      {/* Main Table Container */}
      <Paper
        elevation={0}
        sx={{
          border: "1px solid #E2E8F0",
          borderRadius: "16px",
          overflow: "hidden",
          boxShadow: "0 1px 3px rgba(16, 24, 40, 0.05)",
          bgcolor: "#FFFFFF"
        }}
      >
        {/* Table Search Header */}
        <Box sx={{
          p: 3,
          borderBottom: "1px solid #E2E8F0",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2
        }}>
          <Typography variant="body1" fontWeight={700} color="#0F172A">
            Clinical Departments ({filteredDepartments.length})
          </Typography>
          <TextField
            placeholder="Search departments..."
            size="small"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            sx={{
              width: { xs: "100%", sm: 260 },
              "& .MuiOutlinedInput-root": {
                borderRadius: "8px",
                bgcolor: "#F8FAFC",
              }
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: "#94A3B8", fontSize: 20 }} />
                </InputAdornment>
              ),
            }}
          />
        </Box>

        {/* Data Table */}
        <Box sx={{ overflowX: "auto" }}>
          <Table sx={{ minWidth: 650 }}>
            <TableHead>
              <TableRow sx={{ bgcolor: "#F8FAFC" }}>
                <TableCell sx={{ color: "#475569", fontWeight: 600, fontSize: "0.75rem", py: 2, borderBottom: "1px solid #E2E8F0" }}>
                  DEPARTMENT NAME
                </TableCell>
                <TableCell sx={{ color: "#475569", fontWeight: 600, fontSize: "0.75rem", py: 2, borderBottom: "1px solid #E2E8F0" }}>
                  CODE
                </TableCell>
                <TableCell sx={{ color: "#475569", fontWeight: 600, fontSize: "0.75rem", py: 2, borderBottom: "1px solid #E2E8F0" }}>
                  DOCTORS COUNT
                </TableCell>
                <TableCell sx={{ color: "#475569", fontWeight: 600, fontSize: "0.75rem", py: 2, borderBottom: "1px solid #E2E8F0" }}>
                  STATUS
                </TableCell>
                <TableCell align="right" sx={{ color: "#475569", fontWeight: 600, fontSize: "0.75rem", py: 2, borderBottom: "1px solid #E2E8F0", pr: 4 }}>
                  ACTIONS
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredDepartments.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 6, color: "#64748B", fontSize: "0.875rem" }}>
                    No departments found
                  </TableCell>
                </TableRow>
              ) : (
                filteredDepartments.map((dept) => {
                  const docCount = doctorCounts[dept.id] || 0;
                  return (
                    <TableRow key={dept.id} hover sx={{ "&:last-child td, &:last-child th": { border: 0 } }}>
                      {/* Dept Name with Avatar */}
                      <TableCell sx={{ py: 2, borderBottom: "1px solid #F1F5F9" }}>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                          <Avatar sx={{
                            width: 32,
                            height: 32,
                            fontSize: "0.8rem",
                            fontWeight: 700,
                            bgcolor: dept.isActive ? "#0284C715" : "#64748B15",
                            color: dept.isActive ? "#0284C7" : "#64748B",
                            border: `1px solid ${dept.isActive ? "#0284C720" : "#64748B20"}`
                          }}>
                            {getDeptInitials(dept.name)}
                          </Avatar>
                          <Typography variant="body2" fontWeight={600} color="#1E293B">
                            {dept.name}
                          </Typography>
                        </Box>
                      </TableCell>

                      {/* Code */}
                      <TableCell sx={{ py: 2, borderBottom: "1px solid #F1F5F9" }}>
                        <Chip
                          label={dept.code}
                          size="small"
                          sx={{
                            fontFamily: "monospace",
                            fontWeight: 700,
                            fontSize: "0.75rem",
                            bgcolor: "#F1F5F9",
                            color: "#475569"
                          }}
                        />
                      </TableCell>

                      {/* Doctors count */}
                      <TableCell sx={{ py: 2, borderBottom: "1px solid #F1F5F9", color: "#475569", fontWeight: 600 }}>
                        {docCount}
                      </TableCell>

                      {/* Status */}
                      <TableCell sx={{ py: 2, borderBottom: "1px solid #F1F5F9" }}>
                        <Chip
                          label={dept.isActive ? "Active" : "Inactive"}
                          size="small"
                          sx={{
                            bgcolor: dept.isActive ? "#10B98110" : "#64748B10",
                            color: dept.isActive ? "#10B981" : "#64748B",
                            fontWeight: 600,
                            fontSize: "0.75rem",
                            border: `1px solid ${dept.isActive ? "#10B9812A" : "#64748B2A"}`
                          }}
                        />
                      </TableCell>

                      {/* Actions */}
                      <TableCell align="right" sx={{ py: 2, borderBottom: "1px solid #F1F5F9", pr: 4 }}>
                        <Stack direction="row" spacing={1} justifyContent="flex-end" alignItems="center">
                          <IconButton
                            size="small"
                            onClick={() => openEdit(dept)}
                            sx={{
                              color: "#0284C7",
                              bgcolor: "#0284C708",
                              "&:hover": { bgcolor: "#0284C715" }
                            }}
                          >
                            <EditIcon fontSize="small" />
                          </IconButton>
                          <FormControlLabel
                            control={
                              <Switch
                                size="small"
                                checked={dept.isActive}
                                onChange={() => toggleActive(dept)}
                                color="success"
                              />
                            }
                            label=""
                            sx={{ m: 0 }}
                          />
                        </Stack>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </Box>
      </Paper>

      {/* Edit/Add Dialog */}
      <Dialog
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: "16px",
            p: 1.5,
          }
        }}
      >
        <DialogTitle sx={{ fontWeight: 800, color: "#0F172A", fontSize: "1.25rem", pb: 1 }}>
          {editId ? "Edit Department" : "Add Department"}
        </DialogTitle>
        <DialogContent>
          <Stack spacing={2.5} sx={{ mt: 1.5 }}>
            {submitError && <Alert severity="error" sx={{ borderRadius: "8px" }}>{submitError}</Alert>}
            <TextField
              label="Department Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              fullWidth
              variant="outlined"
              placeholder="e.g. Cardiology"
              InputLabelProps={{ shrink: true }}
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: "8px" } }}
            />
            <TextField
              label="Code"
              value={form.code}
              onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
              fullWidth
              variant="outlined"
              placeholder="e.g. CARD"
              InputLabelProps={{ shrink: true }}
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: "8px" } }}
            />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2, gap: 1 }}>
          <Button
            onClick={() => setModalOpen(false)}
            sx={{
              color: "#64748B",
              fontWeight: 600,
              "&:hover": { bgcolor: "#F1F5F9" }
            }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleSave}
            sx={{
              bgcolor: "#0284C7",
              borderRadius: "8px",
              px: 3,
              fontWeight: 600,
              "&:hover": { bgcolor: "#0369A1" }
            }}
          >
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
