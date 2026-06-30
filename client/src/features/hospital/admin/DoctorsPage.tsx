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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Stack,
  Alert,
  MenuItem,
  Avatar,
  InputAdornment,
  Switch,
  FormControlLabel,
  IconButton,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import SearchIcon from "@mui/icons-material/Search";
import useAxios from "../../../api/useAxios";
import {
  getDoctors,
  createDoctor,
  updateDoctor,
  getDepartments,
  getDoctorStatistics,
  Doctor,
  Department,
  DoctorStatistics,
} from "../../../api/hospital";
import { LoadingState, ErrorState } from "../../../common/component/hospital/PageStates";

export default function DoctorsPage() {
  const axios = useAxios();
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [queueMap, setQueueMap] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editDoctor, setEditDoctor] = useState<Doctor | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    departmentId: "",
    doctorCode: "",
    roomNumber: "",
  });
  const [submitError, setSubmitError] = useState("");

  const load = async () => {
    try {
      const [docRes, deptRes, statRes] = await Promise.all([
        getDoctors(axios),
        getDepartments(axios),
        getDoctorStatistics(axios),
      ]);
      setDoctors(docRes.data);
      setDepartments(deptRes.data.filter((d) => d.isActive));
      const map: Record<string, number> = {};
      statRes.data.forEach((s: DoctorStatistics) => {
        map[s.doctorId] = s.activeQueueCount;
      });
      setQueueMap(map);
    } catch {
      setError("Failed to load doctors");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [axios]);

  const openAdd = () => {
    setEditDoctor(null);
    setForm({ name: "", email: "", password: "", departmentId: "", doctorCode: "", roomNumber: "" });
    setSubmitError("");
    setModalOpen(true);
  };

  const openEdit = (doc: Doctor) => {
    setEditDoctor(doc);
    setForm({
      name: doc.user.name,
      email: doc.user.email,
      password: "",
      departmentId: doc.departmentId,
      doctorCode: doc.doctorCode,
      roomNumber: doc.roomNumber,
    });
    setSubmitError("");
    setModalOpen(true);
  };

  const handleSave = async () => {
    try {
      if (editDoctor) {
        await updateDoctor(axios, editDoctor.id, {
          name: form.name,
          departmentId: form.departmentId,
          roomNumber: form.roomNumber,
        });
      } else {
        if (!form.password) {
          setSubmitError("Password is required for new doctors");
          return;
        }
        await createDoctor(axios, form);
      }
      setModalOpen(false);
      setLoading(true);
      await load();
    } catch {
      setSubmitError("Failed to save doctor");
    } finally {
      setLoading(false);
    }
  };

  const toggleActive = async (doc: Doctor) => {
    try {
      await updateDoctor(axios, doc.id, { isActive: !doc.user.isActive });
      await load();
    } catch {
      setError("Failed to update doctor status");
    }
  };

  if (loading && doctors.length === 0) return <LoadingState />;
  if (error) return <ErrorState message={error} />;

  const filteredDoctors = doctors.filter((doc) => {
    const query = searchQuery.toLowerCase();
    return (
      doc.user.name.toLowerCase().includes(query) ||
      doc.doctorCode.toLowerCase().includes(query) ||
      doc.department.name.toLowerCase().includes(query) ||
      doc.roomNumber.toLowerCase().includes(query)
    );
  });

  const getDocInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .substring(0, 2);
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
            Doctors Directory
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ fontSize: "0.875rem", color: "#64748B" }}>
            Register new medical practitioners, assign rooms, and toggle active shifts.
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
          Add Doctor
        </Button>
      </Box>

      {/* Main Table Paper */}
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
        {/* Table Search & Title Header */}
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
            Active Doctors ({filteredDoctors.length})
          </Typography>
          <TextField
            placeholder="Search name, code, dept, room..."
            size="small"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            sx={{
              width: { xs: "100%", sm: 280 },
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
                  DOCTOR NAME
                </TableCell>
                <TableCell sx={{ color: "#475569", fontWeight: 600, fontSize: "0.75rem", py: 2, borderBottom: "1px solid #E2E8F0" }}>
                  CODE
                </TableCell>
                <TableCell sx={{ color: "#475569", fontWeight: 600, fontSize: "0.75rem", py: 2, borderBottom: "1px solid #E2E8F0" }}>
                  DEPARTMENT
                </TableCell>
                <TableCell sx={{ color: "#475569", fontWeight: 600, fontSize: "0.75rem", py: 2, borderBottom: "1px solid #E2E8F0" }}>
                  ROOM NUMBER
                </TableCell>
                <TableCell sx={{ color: "#475569", fontWeight: 600, fontSize: "0.75rem", py: 2, borderBottom: "1px solid #E2E8F0" }}>
                  ACTIVE QUEUE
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
              {filteredDoctors.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} align="center" sx={{ py: 6, color: "#64748B", fontSize: "0.875rem" }}>
                    No doctors found
                  </TableCell>
                </TableRow>
              ) : (
                filteredDoctors.map((doc) => {
                  const docQueue = queueMap[doc.id] ?? 0;
                  const isActive = doc.user.isActive;
                  return (
                    <TableRow key={doc.id} hover sx={{ "&:last-child td, &:last-child th": { border: 0 } }}>
                      {/* Name + Avatar */}
                      <TableCell sx={{ py: 2, borderBottom: "1px solid #F1F5F9" }}>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                          <Avatar sx={{
                            width: 32,
                            height: 32,
                            fontSize: "0.8rem",
                            fontWeight: 700,
                            bgcolor: isActive ? "#10B98115" : "#64748B15",
                            color: isActive ? "#10B981" : "#64748B",
                            border: `1px solid ${isActive ? "#10B9812A" : "#64748B2A"}`
                          }}>
                            {getDocInitials(doc.user.name)}
                          </Avatar>
                          <Typography variant="body2" fontWeight={600} color="#1E293B">
                            {doc.user.name}
                          </Typography>
                        </Box>
                      </TableCell>

                      {/* Code */}
                      <TableCell sx={{ py: 2, borderBottom: "1px solid #F1F5F9" }}>
                        <Chip
                          label={doc.doctorCode}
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

                      {/* Department */}
                      <TableCell sx={{ py: 2, borderBottom: "1px solid #F1F5F9" }}>
                        <Chip
                          label={doc.department.name}
                          size="small"
                          sx={{
                            bgcolor: "#0284C70A",
                            color: "#0284C7",
                            fontWeight: 600,
                            fontSize: "0.75rem",
                            border: "1px solid #0284C71A"
                          }}
                        />
                      </TableCell>

                      {/* Room */}
                      <TableCell sx={{ py: 2, borderBottom: "1px solid #F1F5F9", color: "#475569", fontWeight: 600 }}>
                        {doc.roomNumber}
                      </TableCell>

                      {/* Queue Count badge */}
                      <TableCell sx={{ py: 2, borderBottom: "1px solid #F1F5F9" }}>
                        <Chip
                          label={docQueue}
                          size="small"
                          sx={{
                            bgcolor: docQueue > 0 ? "#EF444410" : "#F1F5F9",
                            color: docQueue > 0 ? "#EF4444" : "#64748B",
                            fontWeight: 700,
                            fontSize: "0.75rem",
                            minWidth: 32
                          }}
                        />
                      </TableCell>

                      {/* Status */}
                      <TableCell sx={{ py: 2, borderBottom: "1px solid #F1F5F9" }}>
                        <Chip
                          label={isActive ? "Active" : "Inactive"}
                          size="small"
                          sx={{
                            bgcolor: isActive ? "#10B98110" : "#64748B10",
                            color: isActive ? "#10B981" : "#64748B",
                            fontWeight: 600,
                            fontSize: "0.75rem",
                            border: `1px solid ${isActive ? "#10B9812A" : "#64748B2A"}`
                          }}
                        />
                      </TableCell>

                      {/* Actions */}
                      <TableCell align="right" sx={{ py: 2, borderBottom: "1px solid #F1F5F9", pr: 4 }}>
                        <Stack direction="row" spacing={1} justifyContent="flex-end" alignItems="center">
                          <IconButton
                            size="small"
                            onClick={() => openEdit(doc)}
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
                                checked={isActive}
                                onChange={() => toggleActive(doc)}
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

      {/* Add / Edit Dialog */}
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
          {editDoctor ? "Edit Doctor Details" : "Add New Doctor"}
        </DialogTitle>
        <DialogContent>
          <Stack spacing={2.5} sx={{ mt: 1.5 }}>
            {submitError && <Alert severity="error" sx={{ borderRadius: "8px" }}>{submitError}</Alert>}
            <TextField
              label="Doctor Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              fullWidth
              variant="outlined"
              placeholder="e.g. Dr. Ramesh Patil"
              InputLabelProps={{ shrink: true }}
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: "8px" } }}
            />
            {!editDoctor && (
              <>
                <TextField
                  label="Email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  fullWidth
                  variant="outlined"
                  placeholder="name@hospital.gov.in"
                  InputLabelProps={{ shrink: true }}
                  sx={{ "& .MuiOutlinedInput-root": { borderRadius: "8px" } }}
                />
                <TextField
                  label="Password"
                  type="password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  fullWidth
                  variant="outlined"
                  placeholder="••••••••"
                  InputLabelProps={{ shrink: true }}
                  sx={{ "& .MuiOutlinedInput-root": { borderRadius: "8px" } }}
                />
              </>
            )}
            <TextField
              select
              label="Department"
              value={form.departmentId}
              onChange={(e) => setForm({ ...form, departmentId: e.target.value })}
              fullWidth
              variant="outlined"
              InputLabelProps={{ shrink: true }}
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: "8px" } }}
            >
              {departments.map((d) => (
                <MenuItem key={d.id} value={d.id}>{d.name}</MenuItem>
              ))}
            </TextField>
            {!editDoctor && (
              <TextField
                label="Doctor Code"
                value={form.doctorCode}
                onChange={(e) => setForm({ ...form, doctorCode: e.target.value })}
                fullWidth
                variant="outlined"
                placeholder="e.g. DOC001"
                InputLabelProps={{ shrink: true }}
                sx={{ "& .MuiOutlinedInput-root": { borderRadius: "8px" } }}
              />
            )}
            <TextField
              label="Room Number"
              value={form.roomNumber}
              onChange={(e) => setForm({ ...form, roomNumber: e.target.value })}
              fullWidth
              variant="outlined"
              placeholder="e.g. Room 102"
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
