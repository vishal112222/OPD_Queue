import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState, useAppSelector } from "../../redux/store";
import useAxios from "../../api/useAxios";
import { fetchAllAudittask } from "../../api/project";
import useAEPoc from "../ProjectListForAEPoc/useAEPoc";
import { fetchProjectById } from "../../redux/projectManagementSlice";
import { downloadRoc } from "../../api/rocData";
import { FileCheck, FileText, Search, TriangleAlert } from "lucide-react";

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

type Gaps = {
  filteredGaps?: {
    createDtTime: string;
    updateDtTime: string;
    department: string;
    identifiedGaps: {
      status: string;
    }[];
  }[];
  totalNoOfGaps?: number;
  data?: { completedGaps?: number }[];
};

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
  cdeDocs: {
    fileName: string;
    uploadedAt: string;
  };
  aeInternalAssessors:
    | {
        name: string;
        email: string;
        role: string;
        department: string;
        mobileNumber: string;
      }[]
    | null;
};

type AuditPhase = {
  title: string;
  desc: string;
  percent: number;
  started: string | null;
  ended: string | null;
  note: string;
};

export default function useDashboardQSA() {
  const dispatch = useDispatch<AppDispatch>();
  const axiosInstance = useAxios();
  const loginUser = useSelector((state: RootState) => state.login.user);
  const { currentPage } = useAppSelector(
    (state: RootState) => state.projectManagement
  );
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
        console.log("Fetched Dashboard Data:", { res });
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

        const scopingData = proj.scopingQSTRNRData?.[0];
        setStarted(scopingData?.createDtTime || "");
        setEnded(scopingData?.updateDtTime || "");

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
      const avgCompletion = Math.round(
        dept.totalCompletion / dept.devicesCount
      );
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
      (item) => item?.isCompletedAllQuestions === true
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
    if (percent === 100)
      return {
        status: "Complete",
        iconBg: "#e2fbe8",
        progressColor: "#22c55e",
      };
    if (percent > 0)
      return { status: "Ongoing", iconBg: "#fcedd8", progressColor: "#f97316" };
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


  // 
  const currentPhase: string = project?.currentAuditStage || "asessment";

  const totalScopingQuestions = sqSubmitted + sqPending;
  const hasAssets = devices.length > 0;
  const hasQuestionnaires = totalScopingQuestions > 0;

  const scopingProgressBar =
    totalScopingQuestions > 0
      ? Math.round((sqSubmitted / totalScopingQuestions) * 100)
      : 0;

  let scopeStatus: "not_started" | "in_progress" | "completed" = "not_started";
  let scopeProgress = 0;

  if (hasQuestionnaires || hasAssets) {
    scopeStatus = "in_progress";
    scopeProgress = scopingProgress;
  }

  if (hasAssets && totalScopingQuestions > 0 && sqPending === 0) {
    scopeStatus = "completed";
    scopeProgress = 100;
  }


// 
 const auditPhases = [
    {
      title: "Scoping",
      desc: "Asset identification and scope definition",
      percent: scopingProgress,
      started: started,
      ended: ended,
      note: "Ends after asset identification is complete",
      icon: Search,
    },
    {
      title: "Assessment",
      desc: "Gap analysis and assessment activities",
      percent: assessmentProgress,
      started: assesmentstarted,
      ended: assesmentEnded,
      note: "Ends after Gap Report is sent",
       icon: FileText ,
    },
    {
      title: "G&R",
      desc: "Gap remediation and validation",
      percent: gapProgress,
      started: gapPhaseStarted,
      ended: gapPhaseEnded,
      note: "Ends after ROC is sent for review",
      icon: TriangleAlert ,
    },
    {
      title: "ROC Submission",
      desc: "ROC Submission and Approval",
      percent: rocProgress,
      started: gapPhaseStarted,
      ended: gapPhaseEnded,
      note: "Ends when ROC is approved by all stakeholders",
      icon: FileCheck,
    },
  ];
 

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
    handleDownload,

    scopeStatus,
    scopeProgress,
    currentPhase,
    totalScopingQuestions,
    scopingProgressBar,
auditPhases,
  };
}
