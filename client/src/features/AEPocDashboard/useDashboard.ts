import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState, useAppSelector } from "../../redux/store";
import useAxios from "../../api/useAxios";
import { fetchAllAudittask } from "../../api/project";
import useAEPoc from "../ProjectListForAEPoc/useAEPoc";
import { fetchProjectById } from "../../redux/projectManagementSlice";
import { downloadRoc } from "../../api/rocData";

type DepartmentStats = {
  name: string;
  submitted: number;
  pending: number;
  completion: number;
  color: string;
};

type department = {
  name: string;
  submitted: number;
  pending: number;
  totalCompletion: number;
  devicesCount: number;
};

type Device = {
  id?: string;
  department?: string;
  deviceRefName?: string;
  deviceType?: string;   
  questionnaire?: {
    id?: string;
    title?: string;
    description?: string;
    deviceType?: string;
    createDtTime?: string;
    updateDtTime?: string;
    isCompletedAllQuestions?: boolean;
    questions?: {
      userResponse?: string | null;
    }[];
  };
};

type AssessorStatus = "occupied" | "partial" | "available";


type Gaps = {
  filteredGaps?: {
    createDtTime: string;
    updateDtTime: string;
    department: string;
    deviceType: string;
    identifiedGaps: {
      status: string;
    }[];
  }[];
  totalNoOfGaps?: number;
 data?: {
    AEInternalAssessor: string;
    totalGaps: number;
    completedGaps: number;
  }[];
};
interface CDEDoc {
  fileName: string;
  fileType: string;       
  folderName: string;
  s3Path: string;
  status: string;         
}

type Project = {
  _id: string;
  projectName: string;
  description: string;
  status: string;
  updateDtTime: string;
  createDtTime: string;
  clientInfo: { pocName: string };
  auditEntity: { pocName: string };
  assignedTo: { id: string; role: string; name: string }[];
  currentAuditStage: string;
  scopingQSTRNRData: {
    status: string | null;
    createDtTime: string;
    updateDtTime: string;
    questions: { userResponse: string }[];
    isCompletedAllQuestions?: boolean;

  }[];
  cdeDocs?: CDEDoc[] | null;
  aeInternalAssessors: {
  name: string;
  email: string;
  role: string;
  department: string;
  mobileNumber: string;
  }[] | null;
};

   type AuditPhase = {
    title: string;
    desc: string;
    percent: number;
    started: string | null;
    ended: string | null;
    note: string;
  };

export default function useDashboard() {
  const dispatch = useDispatch<AppDispatch>();
  const axiosInstance = useAxios();
  const loginUser = useSelector((state: RootState) => state.login.user);
  const { currentPage } = useAppSelector((state: RootState) => state.projectManagement);
  const { handleComplianceChange, complianceType } = useAEPoc();
  const [loading, setLoading] = useState(true);
  const [project, setProject] = useState<Project>();
  const [devices, setDevices] = useState<Device[]>([]);
  const [gaps, setGaps] = useState<Gaps>({});
  const [submittedCount, setSubmittedCount] = useState(0);
  const [departments, setDepartments] = useState<DepartmentStats[]>([]);
  const [totalAssessments, setTotalAssessments] = useState(0);
  const [started, setStarted] = useState("");
  const [ended, setEnded] = useState("");
  const [assesmentstarted, setAssesmentStarted] = useState("");
  const [assesmentEnded, setAssesmentEnded] = useState("");
  const [gapPhaseStarted, setGapPhaseStarted] = useState<string | null>(null);
  const [gapPhaseEnded, setGapPhaseEnded] = useState<string | null>(null);
  const [completedGaps, setCompletedGaps] = useState(0);
  const [totalGaps, setTotalGaps] = useState(0);
  const [activeProjects, setActiveProjects] = useState(0);
  const [sqSubmitted, setSqSubmitted] = useState(0);
  const [sqPending, setSqPending] = useState(0);

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      try {
        const resultAction = await dispatch(
          fetchProjectById({
            axiosInstance,
            userId: loginUser?.id as string,
            role: loginUser?.roles as string[],
            page: currentPage as number,
            limit: 5,
          })
        ).unwrap();
        setActiveProjects(resultAction?.totalCount || 0);
        const firstProject = resultAction?.projects?.[0];
        if (!firstProject?._id) return;

        const res = await fetchAllAudittask(axiosInstance, firstProject._id);

        const proj = res.projectDetails;
        const devs = res.devices;
        const gapsData = res.gaps;

        setProject(proj);
        setDevices(devs);
        setGaps(gapsData);
        setTotalAssessments(devs?.length || 0);
        setTotalGaps(gapsData?.totalNoOfGaps || 0);
        setCompletedGaps(
          (gapsData?.data as Array<{ completedGaps?: number }>)?.reduce(
            (acc, item) => acc + (item.completedGaps || 0),
            0
          ) || 0
        );

        // Scoping dates
        const scopingData = proj.scopingQSTRNRData?.[0];
        setStarted(scopingData?.createDtTime || "");
        setEnded(scopingData?.updateDtTime || "");

        // Assessment dates
        const sortedCreate = [...devs].sort(
          (a, b) =>
            new Date(a.questionnaire?.createDtTime ?? "").getTime() -
            new Date(b.questionnaire?.createDtTime ?? "").getTime()
        );
        const sortedUpdate = [...devs].sort(
          (a, b) =>
            new Date(b.questionnaire?.updateDtTime ?? "").getTime() -
            new Date(a.questionnaire?.updateDtTime ?? "").getTime()
        );

        setAssesmentStarted(sortedCreate[0]?.questionnaire?.createDtTime || "");
        setAssesmentEnded(sortedUpdate[0]?.questionnaire?.updateDtTime || "");

        // Gap phase dates
        const filteredGaps = gapsData?.filteredGaps ?? [];
        const sortedGapsByCreate = [...filteredGaps].sort(
          (a, b) =>
            new Date(a.createDtTime).getTime() -
            new Date(b.createDtTime).getTime()
        );
        const sortedGapsByUpdate = [...filteredGaps].sort(
          (a, b) =>
            new Date(b.updateDtTime).getTime() -
            new Date(a.updateDtTime).getTime()
        );

        setGapPhaseStarted(sortedGapsByCreate[0]?.createDtTime || null);
        setGapPhaseEnded(sortedGapsByUpdate[0]?.updateDtTime || null);

        const stats = computeDepartmentStats(devs);
        setDepartments(stats);
        const completedAssessments = devs.filter(
  (d: Device) => d.questionnaire?.isCompletedAllQuestions === true
).length;

setSubmittedCount(completedAssessments);


      } catch (error) {
        console.error("Dashboard data fetch failed:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [axiosInstance]);

  const computeDepartmentStats = (devices: Device[]): DepartmentStats[] => {
    const map: Record<string, department> = {};

    devices.forEach((device) => {
      const dept = device.department || "Unknown";
      const questions = device.questionnaire?.questions || [];

      const total = questions.length;
      const submitted = questions.filter(
        (q) => q.userResponse !== "" && q.userResponse !== null
      ).length;

      if (!map[dept]) {
        map[dept] = {
          name: dept,
          submitted: 0,
          pending: 0,
          totalCompletion: 0,
          devicesCount: 0,
        };
      }

      map[dept].submitted += submitted;
      map[dept].pending += total - submitted;
      map[dept].totalCompletion += total ? (submitted / total) * 100 : 0;
      map[dept].devicesCount += 1;
    });

    return Object.values(map).map((dept) => {
      const avgCompletion = Math.round(dept.totalCompletion / dept.devicesCount);

      return {
        name: dept.name,
        submitted: dept.submitted,
        pending: dept.pending,
        completion: avgCompletion,
        color: avgCompletion < 50 ? "red" : "blue",
      };
    });
  };

  const getPercentage = (completed: number, total: number) =>
    total > 0 ? Math.round((completed / total) * 100) : 0;

useEffect(() => {
  if (!project) return;

  const scopingData = project.scopingQSTRNRData ?? [];

  const submitted = scopingData.filter(
    item => item?.isCompletedAllQuestions === true
  ).length;

  const pending = scopingData.length - submitted;

  setSqSubmitted(submitted);
  setSqPending(pending);


}, [project]);


  const scopingProgress = getPercentage(sqSubmitted, project?.scopingQSTRNRData?.length || 0);
  const assessmentProgress = getPercentage(submittedCount, totalAssessments);
  const gapProgress = getPercentage(completedGaps, totalGaps);
  const rocProgress = project?.status?.toLowerCase() === "completed" ? 100 : 0;
  const overallProgress = Math.round(
    (scopingProgress + assessmentProgress + gapProgress + rocProgress) / 4
  );

  const progressWidth = `${overallProgress}%`;

  const istTime = project?.createDtTime
    ? new Date(project.createDtTime).toLocaleDateString("en-IN", {
        timeZone: "Asia/Kolkata",
      })
    : "N/A";

    const isCompleted = project?.status === "Completed";
  
    const today =
      isCompleted && project?.updateDtTime
        ? new Date(project.updateDtTime)
        : new Date();
  
    const todayFormatted = today.toLocaleDateString("en-IN", {
      timeZone: "Asia/Kolkata",
    });
  
  const getDynamicStatus = (percent: number) => {
    if (percent === 100) return { status: "Complete", iconBg: "#e2fbe8",  progressColor: "#22c55e"};
    if (percent > 0) return { status: "Ongoing", iconBg: "#fcedd8", progressColor: "#f97316" };
    return { status: "Pending", iconBg: "#E5E7EB" };
  };
    const startDate = project?.createDtTime
    ? new Date(project.createDtTime)
    : null;

 


    const getDaysSinceStart = (startDate: Date, endDate: Date) => {
    const diffInMs = endDate.getTime() - startDate.getTime();
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    return diffInDays >= 0 ? diffInDays + 1 : 0;
  };

   const daysSinceStart = startDate
    ? getDaysSinceStart(startDate, today)
    : "N/A";
      const getConnectingLineGradient = (
    currentPhase: AuditPhase,
    nextPhase: AuditPhase
  ) => {
    const current = getDynamicStatus(currentPhase.percent);
    const next = getDynamicStatus(nextPhase.percent);

    if (current.status === "Complete" && next.status === "Complete") {
      return "linear-gradient(to right, #22C55E, #22C55E)";
    } else if (current.status === "Complete" && next.status === "Ongoing") {
      return "linear-gradient(to right, #22C55E, #F97316)";
    } else if (current.status === "Complete" && next.status === "Pending") {
      return "linear-gradient(to right, #22C55E, #D1D5DB)";
    } else if (current.status === "Ongoing" && next.status === "Ongoing") {
      return "linear-gradient(to right, #F97316, #F97316)";
    } else if (current.status === "Ongoing" && next.status === "Pending") {
      return "linear-gradient(to right, #F97316, #FED7AA, #D1D5DB)";
    } else {
      return "linear-gradient(to right, #D1D5DB, #D1D5DB)";
    }
  };


const assessorsData =
  project?.aeInternalAssessors?.map((assessor) => {
    const gapItem = gaps?.data?.find(
      (g) => g.AEInternalAssessor === assessor?.email
    );

    const total = gapItem?.totalGaps ?? 0;
    const assessed = gapItem?.completedGaps ?? 0;

    // status logic
    let status: AssessorStatus = "occupied";

    if (total !== 0 && assessed === total) {
      status = "available";
    } else if (assessed >= total / 2 && total !== 0) {
      status = "partial";
    } else if (assessed == total) {
      status = "available";
    }

    return {
      name: assessor.name,
      email: assessor.email,
      assessed,
      total,
      status,
    };
  }) ?? [];


const handleDownload = async () => {
    try {
      if (project && typeof project._id === "string" && project._id) {
        const response = await downloadRoc(axiosInstance, project._id);
 
        const blob = new Blob([response.data]);
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
 
        link.href = url;
        link.setAttribute("download", `roc-${project.projectName}.docx`);
        document.body.appendChild(link);
 
        link.click();
        link.remove();
        window.URL.revokeObjectURL(url);
      }
    } catch (error) {
      console.error("ROC Download Failed:", error);
    }
  };


  return {
    project,
    submittedCount,
    totalAssessments,
    complianceType,
    handleComplianceChange,
    istTime,
    progressWidth,
    loading,
    departments,
    totalGaps,
    completedGaps,
    started,
    ended,
    scopingProgress,
    assessmentProgress,
    gapProgress,
    rocProgress,
    assesmentEnded,
    assesmentstarted,
    gapPhaseEnded,
    gapPhaseStarted,
    gaps,
    devices,
    getConnectingLineGradient,
    daysSinceStart,
    todayFormatted,
    isCompleted,
    getDynamicStatus,
    activeProjects,
    sqSubmitted,
    sqPending,
    assessorsData,
    handleDownload
  };
}
