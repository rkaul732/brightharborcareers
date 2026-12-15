const env = window.BHC_ENV || {};
const hasSupabase =
  Boolean(env.supabaseUrl && env.supabaseAnonKey) &&
  !env.supabaseUrl.includes("your-project-ref") &&
  !env.supabaseAnonKey.includes("your-public");
const STAFF_PORTAL_URL = "https://brightharborstaffportal.netlify.app/";
const STAFFING_AUTH_URL = "https://oujsnvrmvxnwlbnusbfp.supabase.co";
const STAFFING_PUBLIC_KEY = "sb_publishable_JRD9jTKQzMTFutVzLpsraQ_aC3Gw-Pe";
env.staffingSupabaseUrl = STAFFING_AUTH_URL;
env.staffingSupabaseAnonKey = STAFFING_PUBLIC_KEY;
const hasStaffingAuth = true;

const roleProfiles = {
  recruiter: {
    label: "Recruiter",
    summary:
      "Owns requisitions, publishes roles, screens candidates, and keeps the pipeline moving.",
    capabilities: ["Create jobs", "Publish jobs", "Move candidates", "Add screening notes"]
  },
  hiring_manager: {
    label: "Hiring manager",
    summary:
      "Reviews shortlists, evaluates interviews, and gives structured hiring feedback.",
    capabilities: ["Review candidates", "Advance interviews", "Submit scorecards", "Approve offers"]
  },
  admin: {
    label: "Admin",
    summary:
      "Controls role permissions, compliance settings, integrations, and workspace governance.",
    capabilities: ["Manage users", "Configure workflows", "Audit activity", "Archive jobs"]
  }
};

const pipelineStages = ["new", "screening", "interview", "offer", "hired"];

const defaultPipelineLabels = {
  new: "New",
  screening: "Screening",
  interview: "Interview",
  offer: "Offer",
  hired: "Hired"
};

const defaultWorkflows = [
  {
    id: "workflow-standard",
    name: "Standard hiring",
    status: "active",
    stages: {
      new: "New",
      screening: "Screening",
      interview: "Interview",
      offer: "Offer",
      hired: "Hired"
    }
  },
  {
    id: "workflow-clinical",
    name: "Clinical hiring",
    status: "active",
    stages: {
      new: "Applied",
      screening: "Credential review",
      interview: "Clinical interview",
      offer: "Offer",
      hired: "Hired"
    }
  },
  {
    id: "workflow-high-volume",
    name: "High-volume hiring",
    status: "active",
    stages: {
      new: "Applied",
      screening: "Phone screen",
      interview: "Team interview",
      offer: "Ready to offer",
      hired: "Hired"
    }
  }
];

const requirementOptions = [
  { value: "mandatory", label: "Mandatory" },
  { value: "optional", label: "Optional" },
  { value: "not_required", label: "Not required" }
];

const onboardingDocumentTypes = [
  {
    id: "i9",
    label: "Form I-9",
    keywords: ["i-9", "i9", "employment eligibility", "uscis"]
  },
  {
    id: "w4",
    label: "Federal W-4",
    keywords: ["w-4", "w4", "withholding", "allowance", "tax"]
  },
  {
    id: "direct_deposit",
    label: "Direct deposit",
    keywords: ["direct deposit", "routing", "account number", "payroll"]
  },
  {
    id: "identification",
    label: "Government ID",
    keywords: ["driver license", "passport", "identification", "government id", "photo id"]
  },
  {
    id: "credentials",
    label: "License or certification",
    keywords: ["license", "licensure", "certification", "credential", "certificate"]
  },
  {
    id: "background",
    label: "Background authorization",
    keywords: ["background", "authorization", "consent", "screening"]
  }
];

const onboardingStorageBucket = "onboarding-documents";
const applicantResumeBucket = "applicant-resumes";

const jobStatusOptions = ["published", "draft", "internal", "confidential"];

const defaultBoardSettings = {
  id: "default",
  hero_image_url: "/assets/job-board-hero.png",
  hero_eyebrow: "Bright Harbor Careers",
  hero_title: "Find your next role at Bright Harbor.",
  hero_subtitle: "Explore current openings and apply to the role that fits your next chapter.",
  overlay_opacity: 55
};

const communicationMergeFields = [
  { key: "candidate_name", label: "Candidate name" },
  { key: "candidate_first_name", label: "Candidate first name" },
  { key: "candidate_last_name", label: "Candidate last name" },
  { key: "candidate_email", label: "Candidate email" },
  { key: "job_title", label: "Job title" },
  { key: "department", label: "Department" },
  { key: "job_location", label: "Job location" },
  { key: "company_name", label: "Company name" },
  { key: "recruiter_name", label: "Recruiter name" },
  { key: "hiring_manager", label: "Hiring manager" },
  { key: "application_stage", label: "Pipeline stage" },
  { key: "interview_date_time", label: "Interview date/time" },
  { key: "offer_details", label: "Offer details" },
  { key: "sender_email", label: "Sender email" },
  { key: "reply_to", label: "Reply-to email" }
];

const communicationTriggerEvents = [
  { id: "candidate_applies", label: "Candidate applies" },
  { id: "candidate_imported", label: "Candidate imported" },
  { id: "candidate_stage_changed", label: "Candidate moved to pipeline stage", usesStage: true },
  { id: "candidate_rejected", label: "Candidate rejected" },
  { id: "candidate_withdrawn", label: "Candidate withdrawn" },
  { id: "interview_scheduled", label: "Interview scheduled" },
  { id: "interview_rescheduled", label: "Interview rescheduled" },
  { id: "interview_canceled", label: "Interview canceled" },
  { id: "offer_created", label: "Offer created" },
  { id: "offer_sent", label: "Offer sent" },
  { id: "offer_accepted", label: "Offer accepted" },
  { id: "offer_declined", label: "Offer declined" },
  { id: "candidate_hired", label: "Candidate hired" },
  { id: "candidate_archived", label: "Candidate archived" }
];

const communicationDelayOptions = [
  { value: 0, label: "Immediately" },
  { value: 15, label: "15 minutes" },
  { value: 60, label: "1 hour" },
  { value: 1440, label: "1 day" },
  { value: 4320, label: "3 days" }
];

const communicationTemplateTypes = ["Automated email", "Manual email", "Interview email", "Offer email", "Status update"];

const reportTypes = [
  { id: "time_to_hire", label: "Time to hire" },
  { id: "time_to_fill", label: "Time to fill" },
  { id: "stage_progression", label: "Stage progression" },
  { id: "job_sourcing", label: "Job sourcing" },
  { id: "activity", label: "Activity report" }
];

const defaultSenderAccounts = [
  {
    id: "sender-bright-harbor-hr",
    name: "Bright Harbor HR",
    email: "hr@brightharbor.org",
    reply_to: "hr@brightharbor.org",
    provider: "outlook_dns",
    status: "active",
    dns_status: "pending"
  }
];

const defaultCommunicationTemplates = [
  {
    id: "tmpl-application-received",
    name: "Application received",
    subject: "We received your application for {{job_title}}",
    body:
      "Hello {{candidate_first_name}},\n\nThank you for applying for {{job_title}} at {{company_name}}. Our hiring team has received your application and will review your experience soon.\n\nIf your background aligns with the role, {{recruiter_name}} will contact you with next steps.\n\nThank you,\n{{company_name}} Careers",
    category: "Application",
    template_type: "Automated email",
    status: "active",
    archived_at: ""
  },
  {
    id: "tmpl-interview-stage",
    name: "Interview stage follow-up",
    subject: "Next steps for {{job_title}}",
    body:
      "Hello {{candidate_first_name}},\n\nWe are glad to move you forward for {{job_title}}. The next step is an interview with our team.\n\nInterview timing: {{interview_date_time}}\n\nPlease reply to {{reply_to}} with any scheduling questions.\n\nThank you,\n{{recruiter_name}}",
    category: "Interview",
    template_type: "Interview email",
    status: "active",
    archived_at: ""
  },
  {
    id: "tmpl-offer-sent",
    name: "Offer sent",
    subject: "Offer details for {{job_title}}",
    body:
      "Hello {{candidate_first_name}},\n\nWe are excited to share offer details for {{job_title}} with {{company_name}}.\n\n{{offer_details}}\n\nPlease review and reply to {{reply_to}} with any questions.\n\nWarmly,\n{{recruiter_name}}",
    category: "Offer",
    template_type: "Offer email",
    status: "active",
    archived_at: ""
  },
  {
    id: "tmpl-status-update",
    name: "Candidate status update",
    subject: "Update from {{company_name}} Careers",
    body:
      "Hello {{candidate_first_name}},\n\nThank you for your interest in {{job_title}}. We wanted to share that your current application stage is {{application_stage}}.\n\nWe appreciate your time and interest in {{company_name}}.\n\nThank you,\n{{company_name}} Careers",
    category: "Status update",
    template_type: "Status update",
    status: "active",
    archived_at: ""
  }
];

const defaultAutomationRules = [
  {
    id: "rule-application-received",
    name: "Application confirmation",
    trigger_event: "candidate_applies",
    pipeline_stage: "",
    template_id: "tmpl-application-received",
    sender_account_id: "sender-bright-harbor-hr",
    sender_email: "hr@brightharbor.org",
    reply_to: "hr@brightharbor.org",
    delay_minutes: 0,
    status: "active",
    action_type: "send_email",
    action_config: { actions: ["send_email"] }
  },
  {
    id: "rule-interview-stage",
    name: "Interview stage message",
    trigger_event: "candidate_stage_changed",
    pipeline_stage: "interview",
    template_id: "tmpl-interview-stage",
    sender_account_id: "sender-bright-harbor-hr",
    sender_email: "hr@brightharbor.org",
    reply_to: "hr@brightharbor.org",
    delay_minutes: 15,
    status: "active",
    action_type: "send_email",
    action_config: { actions: ["send_email"] }
  }
];

const demoDepartments = [
  { id: "dept-people", name: "People Operations", parent_id: null, status: "active" },
  { id: "dept-recruiting", name: "Recruiting", parent_id: "dept-people", status: "active" },
  { id: "dept-client", name: "Client Experience", parent_id: null, status: "active" },
  { id: "dept-analytics", name: "Analytics", parent_id: null, status: "active" },
  { id: "dept-clinical", name: "Clinical Services", parent_id: null, status: "active" },
  { id: "dept-programs", name: "Program Coordination", parent_id: "dept-clinical", status: "active" }
];

const demoJobs = [
  {
    id: "job-101",
    title: "Senior Talent Partner",
    department_id: "dept-people",
    subdepartment_id: "dept-recruiting",
    department: "People Operations",
    subdepartment: "Recruiting",
    location: "Boston, MA",
    work_type: "Full Time",
    status: "published",
    hiring_manager: "Maya Rivera",
    workflow_id: "workflow-standard",
    recruiter_name: "Sam Lee",
    review_lead: "Maya Rivera",
    team_members: "Maya Rivera, Sam Lee",
    application_summary: "Resume and contact information are required for this role.",
    summary_requirement: "optional",
    resume_requirement: "mandatory",
    cover_letter_requirement: "optional",
    phone_requirement: "mandatory",
    custom_question_requirement: "mandatory",
    require_resume: true,
    require_cover_letter: false,
    require_phone: true,
    application_question: "Share one recruiting process improvement you have led.",
    summary:
      "Lead recruiting strategy for clinical and operations roles while building a thoughtful candidate experience across every touchpoint.",
    salary_range: "$96k - $118k",
    review_days: 5,
    remote: true,
    skills: ["Recruiting strategy", "ATS operations", "Stakeholder management"],
    applicants: 18,
    interviews: 5,
    posted_at: "2026-07-15"
  },
  {
    id: "job-102",
    title: "Client Success Manager",
    department_id: "dept-client",
    subdepartment_id: null,
    department: "Client Experience",
    subdepartment: "",
    location: "Providence, RI",
    work_type: "Full Time",
    status: "published",
    hiring_manager: "Noah Chen",
    workflow_id: "workflow-standard",
    recruiter_name: "Sam Lee",
    review_lead: "Noah Chen",
    team_members: "Noah Chen, Sam Lee",
    application_summary: "Resume and phone number are required. Cover letters are optional.",
    summary_requirement: "optional",
    resume_requirement: "mandatory",
    cover_letter_requirement: "optional",
    phone_requirement: "mandatory",
    custom_question_requirement: "mandatory",
    require_resume: true,
    require_cover_letter: false,
    require_phone: true,
    application_question: "What client partnership experience is most relevant to this role?",
    summary:
      "Support employer partners, track service quality, and turn hiring insights into smoother client operations.",
    salary_range: "$74k - $88k",
    review_days: 4,
    remote: false,
    skills: ["Account management", "Reporting", "Hiring operations"],
    applicants: 24,
    interviews: 7,
    posted_at: "2026-07-18"
  },
  {
    id: "job-103",
    title: "Workforce Data Analyst",
    department_id: "dept-analytics",
    subdepartment_id: null,
    department: "Analytics",
    subdepartment: "",
    location: "Remote",
    work_type: "Full Time",
    status: "published",
    hiring_manager: "Priya Shah",
    workflow_id: "workflow-high-volume",
    recruiter_name: "Rina Patel",
    review_lead: "Priya Shah",
    team_members: "Priya Shah, Rina Patel",
    application_summary: "Resume is required. Include links to dashboards or analytics samples if available.",
    summary_requirement: "not_required",
    resume_requirement: "mandatory",
    cover_letter_requirement: "not_required",
    phone_requirement: "optional",
    custom_question_requirement: "mandatory",
    require_resume: true,
    require_cover_letter: false,
    require_phone: false,
    application_question: "Which analytics tools have you used most recently?",
    summary:
      "Build dashboards for recruiting funnels, capacity planning, and equitable hiring outcomes across the organization.",
    salary_range: "$90k - $110k",
    review_days: 6,
    remote: true,
    skills: ["SQL", "Dashboarding", "People analytics"],
    applicants: 31,
    interviews: 6,
    posted_at: "2026-07-11"
  },
  {
    id: "job-104",
    title: "Clinical Program Coordinator",
    department_id: "dept-clinical",
    subdepartment_id: "dept-programs",
    department: "Clinical Services",
    subdepartment: "Program Coordination",
    location: "New Haven, CT",
    work_type: "Part Time",
    status: "published",
    hiring_manager: "Elena Brooks",
    workflow_id: "workflow-clinical",
    recruiter_name: "Sam Lee",
    review_lead: "Elena Brooks",
    team_members: "Elena Brooks, Sam Lee",
    application_summary: "Resume, phone number, and licensure details are required for clinical review.",
    summary_requirement: "optional",
    resume_requirement: "mandatory",
    cover_letter_requirement: "optional",
    phone_requirement: "mandatory",
    custom_question_requirement: "mandatory",
    require_resume: true,
    require_cover_letter: false,
    require_phone: true,
    application_question: "List any relevant licenses, certifications, or scheduling constraints.",
    summary:
      "Coordinate candidate onboarding, licensing milestones, and program staffing for a growing clinical team.",
    salary_range: "$38 - $44/hr",
    review_days: 3,
    remote: false,
    skills: ["Program coordination", "Licensing", "Scheduling"],
    applicants: 12,
    interviews: 3,
    posted_at: "2026-07-21"
  },
  {
    id: "job-105",
    title: "HR Systems Administrator",
    department_id: "dept-people",
    subdepartment_id: null,
    department: "People Operations",
    subdepartment: "",
    location: "Hybrid",
    work_type: "Full Time",
    status: "draft",
    hiring_manager: "Avery Stone",
    workflow_id: "workflow-standard",
    recruiter_name: "Rina Patel",
    review_lead: "Avery Stone",
    team_members: "Avery Stone, Rina Patel",
    application_summary: "Resume and systems experience summary are required.",
    summary_requirement: "mandatory",
    resume_requirement: "mandatory",
    cover_letter_requirement: "mandatory",
    phone_requirement: "mandatory",
    custom_question_requirement: "mandatory",
    require_resume: true,
    require_cover_letter: true,
    require_phone: true,
    application_question: "Which HR systems have you administered?",
    summary:
      "Configure HR systems, maintain permissions, and keep recruiting data clean across integrations.",
    salary_range: "$86k - $103k",
    review_days: 5,
    remote: true,
    skills: ["System admin", "Data hygiene", "Compliance"],
    applicants: 0,
    interviews: 0,
    posted_at: "2026-07-29"
  }
];

const demoApplications = [
  {
    id: "app-201",
    job_id: "job-101",
    full_name: "Jordan Ellis",
    email: "jordan.ellis@example.com",
    phone: "(732) 555-0148",
    resume_url: "https://example.com/jordan-ellis-resume.pdf",
    cover_note: "Interested in building thoughtful recruiting programs for clinical teams.",
    candidate_summary_response: "Experienced recruiter focused on candidate experience and structured hiring.",
    status: "screening",
    score: 86,
    source: "Referral",
    applied_at: "2026-07-22",
    recruiter: "Sam Lee"
  },
  {
    id: "app-202",
    job_id: "job-102",
    full_name: "Amara Okafor",
    email: "amara.okafor@example.com",
    phone: "(732) 555-0162",
    resume_url: "https://example.com/amara-okafor-resume.pdf",
    cover_note: "Looking forward to supporting client-facing operations.",
    candidate_summary_response: "Client operations leader with scheduling and quality improvement experience.",
    status: "interview",
    score: 91,
    source: "LinkedIn",
    applied_at: "2026-07-20",
    recruiter: "Sam Lee"
  },
  {
    id: "app-203",
    job_id: "job-103",
    full_name: "Miles Bennett",
    email: "miles.bennett@example.com",
    phone: "(732) 555-0187",
    resume_url: "https://example.com/miles-bennett-resume.pdf",
    cover_note: "Excited by reporting and data quality work.",
    candidate_summary_response: "Analytics professional who enjoys translating data into decisions.",
    status: "new",
    score: 78,
    source: "Google Jobs",
    applied_at: "2026-07-27",
    recruiter: "Rina Patel"
  },
  {
    id: "app-204",
    job_id: "job-101",
    full_name: "Sophia Nguyen",
    email: "sophia.nguyen@example.com",
    phone: "(732) 555-0194",
    resume_url: "https://example.com/sophia-nguyen-resume.pdf",
    cover_note: "Ready to help Bright Harbor scale recruiting operations.",
    candidate_summary_response: "Talent operations specialist with onboarding and compliance coordination experience.",
    status: "hired",
    score: 94,
    source: "Indeed",
    applied_at: "2026-07-16",
    recruiter: "Rina Patel"
  },
  {
    id: "app-205",
    job_id: "job-104",
    full_name: "Ethan Murphy",
    email: "ethan.murphy@example.com",
    phone: "(732) 555-0126",
    resume_url: "https://example.com/ethan-murphy-resume.pdf",
    cover_note: "Interested in coordinating clinical program staffing.",
    candidate_summary_response: "Program coordinator with a background in clinical team support.",
    status: "screening",
    score: 82,
    source: "ZipRecruiter",
    applied_at: "2026-07-25",
    recruiter: "Sam Lee"
  },
  {
    id: "app-206",
    job_id: "job-105",
    full_name: "Leah Martinez",
    email: "leah.martinez@example.com",
    phone: "(732) 555-0175",
    resume_url: "https://example.com/leah-martinez-resume.pdf",
    cover_note: "Prepared to partner with people leaders on hiring operations.",
    candidate_summary_response: "People operations generalist with employee records and onboarding experience.",
    status: "offer",
    score: 89,
    source: "Indeed",
    applied_at: "2026-07-18",
    recruiter: "Rina Patel"
  }
];

const demoOnboardingDocuments = [
  {
    id: "on-doc-001",
    application_id: "app-204",
    file_name: "Sophia Nguyen onboarding packet - I-9 W-4 direct deposit.txt",
    file_type: "text/plain",
    file_size: 1480,
    matched_type_ids: ["i9", "w4", "direct_deposit"],
    uploaded_at: "2026-08-01T14:30:00.000Z",
    scan_notes: "Detected Form I-9, Federal W-4, and direct deposit keywords.",
    content_text:
      "Bright Harbor onboarding packet for Sophia Nguyen\nIncluded sheets: Form I-9 employment eligibility, Federal W-4 withholding, direct deposit payroll authorization."
  }
];

const demoCommunications = [
  {
    id: "comm-301",
    application_id: "app-201",
    job_id: "job-101",
    candidate_name: "Jordan Ellis",
    candidate_email: "jordan.ellis@example.com",
    template_id: "tmpl-application-received",
    automation_rule_id: "rule-application-received",
    trigger_event: "candidate_applies",
    direction: "outbound",
    send_type: "automated",
    subject: "We received your application for Senior Talent Partner",
    body:
      "Hello Jordan Ellis,\n\nThank you for applying for Senior Talent Partner at Bright Harbor. Our hiring team has received your application and will review your experience soon.\n\nIf your background aligns with the role, Sam Lee will contact you with next steps.\n\nThank you,\nBright Harbor Careers",
    sender_email: "hr@brightharbor.org",
    reply_to: "hr@brightharbor.org",
    status: "sent",
    delivery_status: "sent",
    created_at: "2026-07-22T14:30:00.000Z",
    queued_at: "2026-07-22T14:30:00.000Z",
    sent_at: "2026-07-22T14:31:00.000Z",
    send_after: "2026-07-22T14:30:00.000Z",
    error_message: ""
  },
  {
    id: "comm-302",
    application_id: "app-202",
    job_id: "job-102",
    candidate_name: "Amara Okafor",
    candidate_email: "amara.okafor@example.com",
    template_id: "tmpl-interview-stage",
    automation_rule_id: "rule-interview-stage",
    trigger_event: "candidate_stage_changed",
    direction: "outbound",
    send_type: "automated",
    subject: "Next steps for Client Success Manager",
    body:
      "Hello Amara Okafor,\n\nWe are glad to move you forward for Client Success Manager. The next step is an interview with our team.\n\nInterview timing: Scheduling to be confirmed\n\nPlease reply to hr@brightharbor.org with any scheduling questions.\n\nThank you,\nSam Lee",
    sender_email: "hr@brightharbor.org",
    reply_to: "hr@brightharbor.org",
    status: "queued",
    delivery_status: "queued",
    created_at: "2026-07-20T16:20:00.000Z",
    queued_at: "2026-07-20T16:20:00.000Z",
    sent_at: "",
    send_after: "2026-07-20T16:35:00.000Z",
    error_message: ""
  }
];

function defaultActivityEvents() {
  const today = todayIsoDate();
  return [
    {
      id: "activity-401",
      actor_name: "Sam Lee",
      actor_role: "Recruiter",
      job_id: "job-102",
      application_id: "app-202",
      event_type: "candidate_stage_changed",
      details: {
        candidate_name: "Amara Okafor",
        job_title: "Client Success Manager",
        previous_stage: "screening",
        new_stage: "interview"
      },
      event_body: "Moved Amara Okafor from Screening to Interview.",
      created_at: `${today}T09:20:00.000Z`
    },
    {
      id: "activity-402",
      actor_name: "Rina Patel",
      actor_role: "Recruiter",
      job_id: "job-101",
      application_id: "app-204",
      event_type: "candidate_stage_changed",
      details: {
        candidate_name: "Sophia Nguyen",
        job_title: "Senior Talent Partner",
        previous_stage: "offer",
        new_stage: "hired"
      },
      event_body: "Moved Sophia Nguyen from Offer to Hired.",
      created_at: "2026-07-28T13:10:00.000Z"
    },
    {
      id: "activity-403",
      actor_name: "Sam Lee",
      actor_role: "Recruiter",
      job_id: "job-101",
      application_id: "app-201",
      event_type: "manual_communication_sent",
      details: {
        candidate_name: "Jordan Ellis",
        job_title: "Senior Talent Partner",
        subject: "We received your application for Senior Talent Partner"
      },
      event_body: "Sent Jordan Ellis an email about Senior Talent Partner.",
      created_at: "2026-07-22T14:31:00.000Z"
    },
    {
      id: "activity-404",
      actor_name: "Hiring Team",
      actor_role: "Admin",
      job_id: "job-101",
      application_id: "app-204",
      event_type: "onboarding_documents_uploaded",
      details: {
        candidate_name: "Sophia Nguyen",
        job_title: "Senior Talent Partner"
      },
      event_body: "Uploaded onboarding documents for Sophia Nguyen.",
      created_at: "2026-08-01T14:30:00.000Z"
    }
  ];
}

const initialProfile = readLocalProfile();

const state = {
  currentView: "landing",
  jobs: [...demoJobs],
  applications: [...demoApplications],
  selectedJobId: "job-101",
  role: initialProfile.role,
  hrSection: "home",
  settingsSection: "departments",
  hrJobQuery: "",
  hrJobFilters: {
    status: "All",
    department: "All",
    workType: "All"
  },
  jobCreateOpen: false,
  session: readInitialSession(),
  applicantSession: readInitialApplicantSession(),
  staffSession: readInitialStaffSession(),
  staffRole: "employee",
  staffSelectedPrograms: [],
  staffPrimaryProgram: "",
  staffPurpose: "",
  recoverySession: readInitialRecoverySession(),
  applicantProfile: null,
  applicantApplications: [],
  applicationDrafts: [],
  applicantAccountMode: "signin",
  guestApplicationMode: false,
  pendingApplicationJobId: "",
  profile: initialProfile,
  boardSettings: readLocalBoardSettings(),
  boardSections: [],
  boardDraftSections: [],
  boardLayoutPreview: false,
  superAdminVerifiedFor: "",
  selectedBoardSectionId: "",
  carouselPositions: {},
  departments: readLocalDepartments(),
  pipelineSettings: readLocalPipelineSettings(),
  workflows: readLocalWorkflows(),
  communicationTemplates: readLocalCommunicationTemplates(),
  automationRules: readLocalAutomationRules(),
  senderAccounts: readLocalSenderAccounts(),
  communications: readLocalCommunications(),
  activityEvents: readLocalActivityEvents(),
  selectedTemplateId: "",
  selectedAutomationRuleId: "",
  selectedWorkflowId: "",
  selectedCandidateId: demoApplications[0]?.id || "",
  candidateProfileTab: "communications",
  communicationQuery: "",
  manualTemplateId: "",
  manualSubject: "",
  manualBody: "",
  activityUserFilter: "All",
  reportType: "time_to_hire",
  reportDateMode: "today",
  reportDate: todayIsoDate(),
  selectedOnboardingApplicationId: demoApplications.find((application) => application.status === "hired")?.id || "",
  onboardingDocuments: demoOnboardingDocuments.map(normalizeOnboardingDocument),
  selectedOnboardingDocumentId: "",
  expandedDepartmentIds: new Set(),
  addingDepartmentAnchorId: "",
  addingDepartmentParentId: "",
  pendingWorkflowDepartmentId: "",
  movingDepartmentId: "",
  jobCreateTab: "description",
  jobDetailOpen: false,
  applicationOpen: false,
  filters: {
    query: "",
    department: "All",
    location: "All",
    status: "All"
  }
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

function supabaseHeaders(prefer = "return=representation", useAuth = false) {
  const bearer = useAuth && state.session?.accessToken ? state.session.accessToken : env.supabaseAnonKey;
  const headers = {
    apikey: env.supabaseAnonKey,
    Authorization: `Bearer ${bearer}`,
    "Content-Type": "application/json"
  };
  if (prefer) headers.Prefer = prefer;
  return headers;
}

async function supabaseSelect(table, params, useAuth = false) {
  const url = `${env.supabaseUrl}/rest/v1/${table}?${params}`;
  const response = await fetch(url, { headers: supabaseHeaders("", useAuth) });
  if (!response.ok) throw new Error(await response.text());
  return response.json();
}

async function supabaseInsert(table, payload, useAuth = false) {
  const response = await fetch(`${env.supabaseUrl}/rest/v1/${table}`, {
    method: "POST",
    headers: supabaseHeaders("return=representation", useAuth),
    body: JSON.stringify(payload)
  });
  if (!response.ok) throw new Error(await response.text());
  return response.json();
}

async function supabasePatch(table, query, payload, useAuth = false) {
  const response = await fetch(`${env.supabaseUrl}/rest/v1/${table}?${query}`, {
    method: "PATCH",
    headers: supabaseHeaders("return=representation", useAuth),
    body: JSON.stringify(payload)
  });
  if (!response.ok) throw new Error(await response.text());
  return response.json();
}

async function supabaseDelete(table, query, useAuth = false) {
  const response = await fetch(`${env.supabaseUrl}/rest/v1/${table}?${query}`, {
    method: "DELETE",
    headers: supabaseHeaders("return=representation", useAuth)
  });
  if (!response.ok) throw new Error(await response.text());
  return response.json();
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 20000) {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    window.clearTimeout(timeout);
  }
}

async function supabaseUpsert(table, payload, useAuth = false, onConflict = "id") {
  const response = await fetch(`${env.supabaseUrl}/rest/v1/${table}?on_conflict=${encodeURIComponent(onConflict)}`, {
    method: "POST",
    headers: supabaseHeaders("resolution=merge-duplicates,return=representation", useAuth),
    body: JSON.stringify(payload)
  });
  if (!response.ok) throw new Error(await response.text());
  return response.json();
}

function normalizeBoardSettings(settings = {}) {
  const overlayValue = Number(settings.overlay_opacity ?? defaultBoardSettings.overlay_opacity);
  const overlay_opacity = Math.min(80, Math.max(20, Number.isFinite(overlayValue) ? overlayValue : 55));
  return {
    ...defaultBoardSettings,
    ...settings,
    hero_image_url: String(settings.hero_image_url || defaultBoardSettings.hero_image_url).trim(),
    hero_eyebrow: String(settings.hero_eyebrow || defaultBoardSettings.hero_eyebrow).trim(),
    hero_title: String(settings.hero_title || defaultBoardSettings.hero_title).trim(),
    hero_subtitle: String(settings.hero_subtitle || defaultBoardSettings.hero_subtitle).trim(),
    overlay_opacity
  };
}

function readLocalBoardSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem("bhc-board-settings") || "null");
    return normalizeBoardSettings(saved || defaultBoardSettings);
  } catch (error) {
    return normalizeBoardSettings(defaultBoardSettings);
  }
}

function saveLocalBoardSettings(settings) {
  try {
    localStorage.setItem("bhc-board-settings", JSON.stringify(settings));
  } catch (error) {
    return;
  }
}

function normalizePipelineSettings(settings = {}) {
  const sourceStages = settings.stages || settings;
  const stages = pipelineStages.reduce((labels, stage) => {
    const value = String(sourceStages?.[stage] || "").trim();
    return {
      ...labels,
      [stage]: value || defaultPipelineLabels[stage]
    };
  }, {});

  return {
    id: "default",
    stages
  };
}

function readLocalPipelineSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem("bhc-pipeline-settings") || "null");
    return normalizePipelineSettings(saved || { stages: defaultPipelineLabels });
  } catch (error) {
    return normalizePipelineSettings({ stages: defaultPipelineLabels });
  }
}

function saveLocalPipelineSettings(settings) {
  try {
    localStorage.setItem("bhc-pipeline-settings", JSON.stringify(settings));
  } catch (error) {
    return;
  }
}

function pipelineLabels() {
  return state.pipelineSettings?.stages || defaultPipelineLabels;
}

function pipelineEntries() {
  const labels = pipelineLabels();
  return pipelineStages.map((stage) => [stage, labels[stage] || defaultPipelineLabels[stage]]);
}

function pipelineLabel(stage) {
  return pipelineLabels()[stage] || formatStatus(stage);
}

function normalizeWorkflow(workflow = {}) {
  const sourceStages = workflow.stages || workflow;
  const stages = pipelineStages.reduce((labels, stage) => {
    const value = String(sourceStages?.[stage] || "").trim();
    return {
      ...labels,
      [stage]: value || defaultPipelineLabels[stage]
    };
  }, {});

  return {
    id: String(workflow.id || newClientId("workflow")),
    name: String(workflow.name || "Custom workflow").trim(),
    status: workflow.status === "inactive" ? "inactive" : "active",
    department_ids: Array.isArray(workflow.department_ids)
      ? workflow.department_ids.map(String).filter(Boolean)
      : [],
    stages,
    created_at: workflow.created_at || "",
    updated_at: workflow.updated_at || ""
  };
}

function normalizeWorkflows(workflows = []) {
  return workflows
    .map(normalizeWorkflow)
    .filter((workflow) => workflow.id && workflow.name)
    .sort((a, b) => a.name.localeCompare(b.name));
}

function readLocalWorkflows() {
  try {
    const saved = JSON.parse(localStorage.getItem("bhc-workflows") || "null");
    return normalizeWorkflows(Array.isArray(saved) && saved.length ? saved : defaultWorkflows);
  } catch (error) {
    return normalizeWorkflows(defaultWorkflows);
  }
}

function saveLocalWorkflows(workflows) {
  try {
    localStorage.setItem("bhc-workflows", JSON.stringify(workflows));
  } catch (error) {
    return;
  }
}

function activeWorkflows() {
  return state.workflows.filter((workflow) => workflow.status === "active");
}

function workflowAllowedForDepartment(workflow = {}, departmentId = "") {
  const allowedIds = Array.isArray(workflow.department_ids) ? workflow.department_ids : [];
  if (!allowedIds.length || !departmentId) return true;
  const department = getDepartmentById(departmentId);
  return allowedIds.includes(departmentId) || (department?.parent_id && allowedIds.includes(department.parent_id));
}

function workflowsForDepartment(departmentId = "") {
  const allowed = activeWorkflows().filter((workflow) => workflowAllowedForDepartment(workflow, departmentId));
  return allowed.length ? allowed : activeWorkflows();
}

function defaultWorkflow(departmentId = "") {
  const workflows = workflowsForDepartment(departmentId);
  return (
    workflows.find((workflow) => workflow.id === "workflow-standard") ||
    workflows[0] ||
    normalizeWorkflow(defaultWorkflows[0])
  );
}

function workflowById(id) {
  return state.workflows.find((workflow) => workflow.id === id) || null;
}

function workflowForJob(job = {}) {
  const workflow = workflowById(job.workflow_id);
  return workflow && workflowAllowedForDepartment(workflow, job.department_id) ? workflow : defaultWorkflow(job.department_id);
}

function workflowEntries(workflow = defaultWorkflow()) {
  const labels = workflow?.stages || defaultPipelineLabels;
  return pipelineStages.map((stage) => [stage, labels[stage] || defaultPipelineLabels[stage]]);
}

function workflowLabelForApplication(application = {}) {
  const job = jobById(application.job_id);
  return workflowForJob(job).stages?.[application.status] || pipelineLabel(application.status);
}

function normalizeRequirement(value, fallback = "optional") {
  if (value === true || value === "required") return "mandatory";
  if (value === false) return fallback === "not_required" ? "not_required" : "optional";
  const normalized = String(value || "").trim().toLowerCase().replaceAll("-", "_").replaceAll(" ", "_");
  return requirementOptions.some((option) => option.value === normalized) ? normalized : fallback;
}

function requirementLabel(value) {
  const normalized = normalizeRequirement(value);
  return requirementOptions.find((option) => option.value === normalized)?.label || "Optional";
}

function isMandatoryRequirement(value) {
  return normalizeRequirement(value) === "mandatory";
}

function isVisibleRequirement(value) {
  return normalizeRequirement(value) !== "not_required";
}

function requirementForJob(job = {}, field, legacyBoolean, fallback = "optional") {
  return normalizeRequirement(job[field], job[legacyBoolean] === true ? "mandatory" : job[legacyBoolean] === false ? fallback : fallback);
}

function normalizeDepartment(department = {}) {
  return {
    id: String(department.id || `dept-${Date.now()}`),
    name: String(department.name || "").trim(),
    parent_id: department.parent_id || null,
    status: department.status || "active"
  };
}

function normalizeDepartments(departments = []) {
  return departments
    .map(normalizeDepartment)
    .filter((department) => department.id && department.name)
    .sort((a, b) => a.name.localeCompare(b.name));
}

function readLocalDepartments() {
  try {
    const saved = JSON.parse(localStorage.getItem("bhc-departments") || "null");
    return normalizeDepartments(Array.isArray(saved) && saved.length ? saved : demoDepartments);
  } catch (error) {
    return normalizeDepartments(demoDepartments);
  }
}

function saveLocalDepartments(departments) {
  try {
    localStorage.setItem("bhc-departments", JSON.stringify(departments));
  } catch (error) {
    return;
  }
}

function normalizeProfile(profile = {}) {
  const role = roleProfiles[profile.role] ? profile.role : "recruiter";
  return {
    full_name: String(profile.full_name || "").trim(),
    email: String(profile.email || "").trim(),
    title: String(profile.title || "").trim(),
    department: String(profile.department || "").trim(),
    avatar_url: String(profile.avatar_url || "").trim(),
    is_super_admin: profile.is_super_admin === true,
    role
  };
}

function readLocalProfile() {
  try {
    return normalizeProfile(JSON.parse(localStorage.getItem("bhc-profile") || "null") || {});
  } catch (error) {
    return normalizeProfile({});
  }
}

function saveLocalProfile(profile) {
  try {
    localStorage.setItem("bhc-profile", JSON.stringify(profile));
  } catch (error) {
    return;
  }
}

function newClientId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function normalizeOnboardingRecord(record = {}) {
  return {
    employee_id: String(record.employee_id || "").trim(),
    department_id: String(record.department_id || "").trim(),
    department_name: String(record.department_name || "").trim(),
    manager_name: String(record.manager_name || "").trim(),
    reports_to: String(record.reports_to || "").trim(),
    start_date: String(record.start_date || "").trim(),
    work_location: String(record.work_location || "").trim(),
    employment_type: String(record.employment_type || "").trim()
  };
}

function normalizeOnboardingDocument(record = {}) {
  const uploadedAt = record.uploaded_at || record.created_at || new Date().toISOString();
  return {
    id: String(record.id || newClientId("on-doc")),
    application_id: String(record.application_id || ""),
    file_name: String(record.file_name || "Onboarding document").trim(),
    file_type: String(record.file_type || "application/octet-stream").trim(),
    file_size: Number(record.file_size || 0),
    storage_bucket: String(record.storage_bucket || onboardingStorageBucket).trim(),
    storage_path: String(record.storage_path || "").trim(),
    matched_type_ids: Array.isArray(record.matched_type_ids) ? record.matched_type_ids.map(String) : [],
    scan_notes: String(record.scan_notes || record.scan_summary || "Uploaded for HR review.").trim(),
    content_text: String(record.content_text || ""),
    file: record.file,
    object_url: record.object_url || "",
    uploaded_at: uploadedAt,
    created_at: record.created_at || uploadedAt,
    status: String(record.status || "uploaded").trim()
  };
}

function normalizeTemplateType(value = "") {
  const normalized = String(value || "").trim();
  return communicationTemplateTypes.includes(normalized) ? normalized : "Automated email";
}

function normalizeCommunicationTemplate(template = {}) {
  return {
    id: String(template.id || newClientId("tmpl")),
    name: String(template.name || "").trim(),
    subject: String(template.subject || "").trim(),
    body: String(template.body || "").trim(),
    category: String(template.category || "General").trim() || "General",
    template_type: normalizeTemplateType(template.template_type),
    status: template.status === "inactive" ? "inactive" : "active",
    archived_at: template.archived_at || "",
    created_at: template.created_at || "",
    updated_at: template.updated_at || ""
  };
}

function normalizeCommunicationTemplates(templates = []) {
  return templates
    .map(normalizeCommunicationTemplate)
    .filter((template) => template.id && template.name)
    .sort((a, b) => {
      if (Boolean(a.archived_at) !== Boolean(b.archived_at)) return a.archived_at ? 1 : -1;
      return a.name.localeCompare(b.name);
    });
}

function readLocalCommunicationTemplates() {
  try {
    const saved = JSON.parse(localStorage.getItem("bhc-communication-templates") || "null");
    return normalizeCommunicationTemplates(Array.isArray(saved) && saved.length ? saved : defaultCommunicationTemplates);
  } catch (error) {
    return normalizeCommunicationTemplates(defaultCommunicationTemplates);
  }
}

function saveLocalCommunicationTemplates(templates) {
  try {
    localStorage.setItem("bhc-communication-templates", JSON.stringify(templates));
  } catch (error) {
    return;
  }
}

function normalizeSenderAccount(account = {}) {
  return {
    id: String(account.id || newClientId("sender")),
    name: String(account.name || "Company email").trim(),
    email: String(account.email || "hr@brightharbor.org").trim(),
    reply_to: String(account.reply_to || account.email || "hr@brightharbor.org").trim(),
    provider: String(account.provider || "outlook_dns").trim(),
    status: account.status === "inactive" ? "inactive" : "active",
    dns_status: String(account.dns_status || "pending").trim(),
    created_at: account.created_at || "",
    updated_at: account.updated_at || ""
  };
}

function normalizeSenderAccounts(accounts = []) {
  return accounts
    .map(normalizeSenderAccount)
    .filter((account) => account.id && account.email)
    .sort((a, b) => a.name.localeCompare(b.name));
}

function readLocalSenderAccounts() {
  try {
    const saved = JSON.parse(localStorage.getItem("bhc-sender-accounts") || "null");
    return normalizeSenderAccounts(Array.isArray(saved) && saved.length ? saved : defaultSenderAccounts);
  } catch (error) {
    return normalizeSenderAccounts(defaultSenderAccounts);
  }
}

function saveLocalSenderAccounts(accounts) {
  try {
    localStorage.setItem("bhc-sender-accounts", JSON.stringify(accounts));
  } catch (error) {
    return;
  }
}

function normalizeAutomationRule(rule = {}) {
  const trigger = communicationTriggerEvents.some((event) => event.id === rule.trigger_event)
    ? rule.trigger_event
    : "candidate_applies";
  const delay = Number(rule.delay_minutes || 0);
  return {
    id: String(rule.id || newClientId("rule")),
    name: String(rule.name || "").trim(),
    trigger_event: trigger,
    pipeline_stage: pipelineStages.includes(rule.pipeline_stage || rule.stage) ? rule.pipeline_stage || rule.stage : "",
    template_id: String(rule.template_id || ""),
    sender_account_id: String(rule.sender_account_id || defaultSenderAccounts[0].id),
    sender_email: String(rule.sender_email || defaultSenderAccounts[0].email).trim(),
    reply_to: String(rule.reply_to || rule.sender_email || defaultSenderAccounts[0].reply_to).trim(),
    delay_minutes: Number.isFinite(delay) && delay > 0 ? delay : 0,
    status: rule.status === "inactive" ? "inactive" : "active",
    action_type: String(rule.action_type || "send_email").trim(),
    action_config: rule.action_config || { actions: ["send_email"] },
    created_at: rule.created_at || "",
    updated_at: rule.updated_at || ""
  };
}

function normalizeAutomationRules(rules = []) {
  return rules
    .map(normalizeAutomationRule)
    .filter((rule) => rule.id && rule.name)
    .sort((a, b) => a.name.localeCompare(b.name));
}

function readLocalAutomationRules() {
  try {
    const saved = JSON.parse(localStorage.getItem("bhc-automation-rules") || "null");
    return normalizeAutomationRules(Array.isArray(saved) && saved.length ? saved : defaultAutomationRules);
  } catch (error) {
    return normalizeAutomationRules(defaultAutomationRules);
  }
}

function saveLocalAutomationRules(rules) {
  try {
    localStorage.setItem("bhc-automation-rules", JSON.stringify(rules));
  } catch (error) {
    return;
  }
}

function normalizeCommunication(record = {}) {
  const createdAt = record.created_at || new Date().toISOString();
  return {
    id: String(record.id || newClientId("comm")),
    application_id: String(record.application_id || ""),
    job_id: String(record.job_id || ""),
    candidate_name: String(record.candidate_name || "").trim(),
    candidate_email: String(record.candidate_email || record.to || "").trim(),
    template_id: String(record.template_id || ""),
    automation_rule_id: String(record.automation_rule_id || ""),
    trigger_event: String(record.trigger_event || "manual_send").trim(),
    direction: String(record.direction || "outbound").trim(),
    send_type: String(record.send_type || "manual").trim(),
    subject: String(record.subject || "").trim(),
    body: String(record.body || "").trim(),
    sender_email: String(record.sender_email || record.from || defaultSenderAccounts[0].email).trim(),
    reply_to: String(record.reply_to || defaultSenderAccounts[0].reply_to).trim(),
    status: String(record.status || "queued").trim(),
    delivery_status: String(record.delivery_status || record.status || "queued").trim(),
    provider: String(record.provider || "resend").trim(),
    provider_message_id: String(record.provider_message_id || "").trim(),
    error_message: String(record.error_message || "").trim(),
    queued_at: record.queued_at || createdAt,
    send_after: record.send_after || record.queued_at || createdAt,
    sent_at: record.sent_at || "",
    delay_minutes: Number(record.delay_minutes || 0),
    created_at: createdAt
  };
}

function normalizeCommunications(records = []) {
  return records
    .map(normalizeCommunication)
    .filter((record) => record.id && record.subject)
    .sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));
}

function readLocalCommunications() {
  try {
    const saved = JSON.parse(localStorage.getItem("bhc-communications") || "null");
    return normalizeCommunications(Array.isArray(saved) && saved.length ? saved : demoCommunications);
  } catch (error) {
    return normalizeCommunications(demoCommunications);
  }
}

function saveLocalCommunications(records) {
  try {
    localStorage.setItem("bhc-communications", JSON.stringify(records));
  } catch (error) {
    return;
  }
}

function parseActivityDetails(record = {}) {
  if (record.details && typeof record.details === "object") return record.details;
  if (record.event_body && typeof record.event_body === "object") return record.event_body;
  const body = String(record.event_body || "").trim();
  if (!body) return {};
  try {
    const parsed = JSON.parse(body);
    return parsed && typeof parsed === "object" ? parsed : { message: body };
  } catch (error) {
    return { message: body };
  }
}

function normalizeActivityEvent(record = {}) {
  const createdAt = record.created_at || new Date().toISOString();
  const details = parseActivityDetails(record);
  return {
    id: String(record.id || newClientId("activity")),
    actor_id: String(record.actor_id || "").trim(),
    actor_name: String(record.actor_name || details.actor_name || "Hiring Team").trim(),
    actor_role: String(record.actor_role || details.actor_role || "User").trim(),
    job_id: String(record.job_id || details.job_id || "").trim(),
    application_id: String(record.application_id || details.application_id || "").trim(),
    event_type: String(record.event_type || "activity").trim(),
    event_body: String(record.event_body || details.message || "").trim(),
    details,
    created_at: createdAt
  };
}

function normalizeActivityEvents(records = []) {
  return records
    .map(normalizeActivityEvent)
    .filter((record) => record.id && record.event_type)
    .sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));
}

function readLocalActivityEvents() {
  try {
    const saved = JSON.parse(localStorage.getItem("bhc-activity-events") || "null");
    return normalizeActivityEvents(Array.isArray(saved) && saved.length ? saved : defaultActivityEvents());
  } catch (error) {
    return normalizeActivityEvents(defaultActivityEvents());
  }
}

function saveLocalActivityEvents(records) {
  try {
    localStorage.setItem("bhc-activity-events", JSON.stringify(records));
  } catch (error) {
    return;
  }
}

function numberOrNull(value) {
  const number = Number(String(value || "").replace(/[^0-9.]/g, ""));
  return Number.isFinite(number) && number > 0 ? number : null;
}

function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);
}

function normalizeSalaryValues(min, max) {
  if (min && max && max < min) return [max, min];
  return [min, max];
}

function buildSalaryRange(min, max) {
  [min, max] = normalizeSalaryValues(min, max);
  if (min && max) return `${formatCurrency(min)} - ${formatCurrency(max)}`;
  if (min) return `From ${formatCurrency(min)}`;
  if (max) return `Up to ${formatCurrency(max)}`;
  return "Shared during screening";
}

function parseKeywords(value) {
  if (Array.isArray(value)) {
    return value.map((keyword) => String(keyword).trim()).filter(Boolean);
  }

  return String(value || "")
    .split(/[,\n]/)
    .map((keyword) => keyword.trim())
    .filter(Boolean);
}

function summarizeText(value) {
  const clean = String(value || "").replace(/\s+/g, " ").trim();
  if (!clean) return "";
  return clean.length > 180 ? `${clean.slice(0, 177).trim()}...` : clean;
}

function renderTextBlock(value, fallback) {
  const lines = String(value || "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  if (!lines.length) return `<p class="summary">${escapeHtml(fallback)}</p>`;
  return lines.map((line) => `<p>${escapeHtml(line)}</p>`).join("");
}

function renderEmailBody(value) {
  return renderTextBlock(value, "No message content recorded.");
}

function formatDateTime(value) {
  if (!value) return "Not recorded";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(date);
}

function todayIsoDate() {
  const date = new Date();
  const timezoneOffset = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - timezoneOffset).toISOString().slice(0, 10);
}

function dateOnly(value) {
  if (!value) return "";
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}/.test(value)) return value.slice(0, 10);
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : date.toISOString().slice(0, 10);
}

function addDays(value, days) {
  const date = new Date(`${dateOnly(value)}T12:00:00`);
  if (Number.isNaN(date.getTime())) return "";
  date.setDate(date.getDate() + Number(days || 0));
  return date.toISOString().slice(0, 10);
}

function isOnOrBefore(value, isoDate) {
  const target = dateOnly(isoDate);
  const source = dateOnly(value);
  return Boolean(source && target && source <= target);
}

function isSameReportDate(value, isoDate) {
  return dateOnly(value) === dateOnly(isoDate);
}

function daysBetween(start, end) {
  const startDate = new Date(`${dateOnly(start)}T12:00:00`);
  const endDate = new Date(`${dateOnly(end)}T12:00:00`);
  if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) return null;
  return Math.max(0, Math.round((endDate - startDate) / 86400000));
}

function average(values = []) {
  const clean = values.filter((value) => Number.isFinite(value));
  if (!clean.length) return null;
  return clean.reduce((total, value) => total + value, 0) / clean.length;
}

function formatDays(value) {
  if (!Number.isFinite(value)) return "Not enough data";
  const rounded = Math.round(value * 10) / 10;
  return `${rounded} ${rounded === 1 ? "day" : "days"}`;
}

function communicationTriggerLabel(trigger) {
  return communicationTriggerEvents.find((event) => event.id === trigger)?.label || formatStatus(trigger);
}

function communicationDelayLabel(minutes) {
  const option = communicationDelayOptions.find((item) => item.value === Number(minutes));
  if (option) return option.label;
  return minutes ? `${minutes} minutes` : "Immediately";
}

function activeCommunicationTemplates() {
  return state.communicationTemplates.filter((template) => !template.archived_at);
}

function communicationTemplateById(id) {
  return state.communicationTemplates.find((template) => template.id === id) || null;
}

function candidateNameParts(name = "") {
  const parts = String(name || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  return {
    first: parts[0] || "Candidate",
    last: parts.length > 1 ? parts[parts.length - 1] : ""
  };
}

function senderAccountById(id) {
  return state.senderAccounts.find((account) => account.id === id) || state.senderAccounts[0] || defaultSenderAccounts[0];
}

function applicationById(id) {
  return state.applications.find((application) => application.id === id) || null;
}

function jobById(id) {
  return state.jobs.find((job) => job.id === id) || null;
}

function actorLabel() {
  return profileDisplayName();
}

function activityActorOptions() {
  return ["All", ...new Set(state.activityEvents.map((event) => event.actor_name).filter(Boolean).sort((a, b) => a.localeCompare(b)))];
}

function stageHistoryFromEvents(application) {
  return state.activityEvents
    .filter(
      (event) =>
        event.application_id === application.id &&
        event.event_type === "candidate_stage_changed" &&
        event.details?.new_stage
    )
    .map((event) => ({
      stage: event.details.new_stage,
      entered_at: event.created_at,
      actor_name: event.actor_name
    }));
}

function inferredStageHistory(application = {}) {
  const currentIndex = pipelineStages.indexOf(application.status);
  const lastIndex = currentIndex >= 0 ? currentIndex : 0;
  const offsets = {
    new: 0,
    screening: 2,
    interview: 5,
    offer: 9,
    hired: 12
  };
  return pipelineStages.slice(0, lastIndex + 1).map((stage) => ({
    stage,
    entered_at: addDays(application.applied_at, offsets[stage] || 0),
    actor_name: application.recruiter || "Hiring Team"
  }));
}

function applicationStageHistory(application = {}) {
  const explicitHistory = Array.isArray(application.stage_history)
    ? application.stage_history.map((entry) => ({
        stage: entry.stage,
        entered_at: entry.entered_at || entry.created_at || entry.date,
        actor_name: entry.actor_name || entry.actor || application.recruiter || "Hiring Team"
      }))
    : [];
  const activityHistory = stageHistoryFromEvents(application);
  const byStage = new Map();
  inferredStageHistory(application)
    .filter((entry) => pipelineStages.includes(entry.stage) && dateOnly(entry.entered_at))
    .forEach((entry) => byStage.set(entry.stage, entry));
  [...explicitHistory, ...activityHistory]
    .filter((entry) => pipelineStages.includes(entry.stage) && dateOnly(entry.entered_at))
    .forEach((entry) => byStage.set(entry.stage, entry));
  return [...byStage.values()].sort((a, b) => new Date(a.entered_at) - new Date(b.entered_at));
}

function stageEnteredAt(application, stage, reportDate = "") {
  const entry = applicationStageHistory(application)
    .filter((item) => item.stage === stage && (!reportDate || isOnOrBefore(item.entered_at, reportDate)))
    .sort((a, b) => new Date(a.entered_at) - new Date(b.entered_at))[0];
  return entry?.entered_at || "";
}

function activityDetailsForEvent(eventType, application = {}, details = {}) {
  const job = jobById(application.job_id) || {};
  const previousStage = details.previous_stage || details.previousStage || "";
  const newStage = details.pipeline_stage || details.new_stage || details.newStage || application.status || "";
  return {
    ...details,
    actor_name: details.actor_name || actorLabel(),
    actor_role: details.actor_role || formatStatus(state.role),
    candidate_name: details.candidate_name || application.full_name || "Candidate",
    candidate_email: details.candidate_email || application.email || "",
    job_title: details.job_title || job.title || "General application",
    job_id: application.job_id || details.job_id || "",
    application_id: application.id || details.application_id || "",
    previous_stage: previousStage,
    new_stage: newStage
  };
}

function activityEventMessage(event = {}) {
  const details = event.details || {};
  if (details.message) return details.message;
  if (event.event_type === "candidate_stage_changed") {
    return `Moved ${details.candidate_name || "candidate"} from ${pipelineLabel(details.previous_stage)} to ${pipelineLabel(details.new_stage)}.`;
  }
  if (event.event_type === "candidate_applied") {
    return `${details.candidate_name || "Candidate"} applied for ${details.job_title || "a job"}.`;
  }
  if (event.event_type === "manual_communication_sent") {
    return `Sent ${details.candidate_name || "candidate"} an email.`;
  }
  if (event.event_type === "manual_communication_resent") {
    return `Resent an email to ${details.candidate_name || "candidate"}.`;
  }
  if (event.event_type === "onboarding_documents_uploaded") {
    return `Uploaded onboarding documents for ${details.candidate_name || "candidate"}.`;
  }
  if (event.event_type === "onboarding_hierarchy_updated") {
    return `Updated onboarding setup for ${details.candidate_name || "candidate"}.`;
  }
  return event.event_body || formatStatus(event.event_type);
}

function communicationContext(application = {}, details = {}) {
  const job = jobById(application.job_id) || {};
  const sender = details.sender || senderAccountById(details.sender_account_id);
  const candidateName = application.full_name || details.candidate_name || "Candidate";
  const nameParts = candidateNameParts(candidateName);
  return {
    candidate_name: candidateName,
    candidate_first_name: nameParts.first,
    candidate_last_name: nameParts.last,
    candidate_email: application.email || details.candidate_email || "",
    job_title: job.title || details.job_title || "the role",
    department: job.department || details.department || "Bright Harbor",
    job_location: job.location || details.job_location || "Location to be confirmed",
    company_name: details.company_name || "Bright Harbor",
    recruiter_name: application.recruiter || state.profile.full_name || profileDisplayName(),
    hiring_manager: job.hiring_manager || details.hiring_manager || "Hiring team",
    application_stage: pipelineLabel(application.status || details.application_stage || "new"),
    interview_date_time: details.interview_date_time || "Scheduling to be confirmed",
    offer_details: details.offer_details || job.salary_range || "Offer details will be shared by the hiring team.",
    sender_email: details.sender_email || sender.email,
    reply_to: details.reply_to || sender.reply_to || sender.email
  };
}

function renderTemplateString(value, context) {
  return String(value || "").replace(/\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g, (match, key) =>
    Object.prototype.hasOwnProperty.call(context, key) ? context[key] : match
  );
}

function profileDisplayName() {
  return state.profile.full_name || state.session?.email || state.profile.email || "Hiring Team";
}

function profileInitials() {
  const source = profileDisplayName();
  const parts = source.includes("@") ? source.split("@")[0].split(/[._-]+/) : source.split(/\s+/);
  return parts
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("") || "BH";
}

function activeDepartments() {
  return state.departments.filter((department) => department.status === "active");
}

function departmentById(id) {
  return state.departments.find((department) => department.id === id) || null;
}

function parentDepartments() {
  return activeDepartments()
    .filter((department) => !department.parent_id)
    .sort((a, b) => a.name.localeCompare(b.name));
}

function childDepartments(parentId) {
  return activeDepartments()
    .filter((department) => department.parent_id === parentId)
    .sort((a, b) => a.name.localeCompare(b.name));
}

function getDepartmentById(id) {
  return activeDepartments().find((department) => department.id === id) || null;
}

function descendantDepartmentIds(departmentId, departments = activeDepartments()) {
  const children = departments.filter((department) => department.parent_id === departmentId);
  return children.reduce((ids, child) => {
    ids.add(child.id);
    descendantDepartmentIds(child.id, departments).forEach((id) => ids.add(id));
    return ids;
  }, new Set());
}

function eligibleParentDepartments(departmentId = "") {
  const blockedIds = departmentId
    ? new Set([departmentId, ...descendantDepartmentIds(departmentId)])
    : new Set();
  return activeDepartments()
    .filter((department) => !blockedIds.has(department.id))
    .sort((a, b) => a.name.localeCompare(b.name));
}

function departmentDisplayRows() {
  const departments = activeDepartments();
  const byParent = departments.reduce((map, department) => {
    const parentKey = department.parent_id || "";
    if (!map.has(parentKey)) map.set(parentKey, []);
    map.get(parentKey).push(department);
    return map;
  }, new Map());
  const rows = [];
  const visited = new Set();

  const walk = (parentId = "", depth = 0) => {
    const children = (byParent.get(parentId) || []).slice().sort((a, b) => a.name.localeCompare(b.name));
    children.forEach((department) => {
      if (visited.has(department.id)) return;
      visited.add(department.id);
      rows.push({ department, depth });
      walk(department.id, depth + 1);
    });
  };

  walk();
  departments
    .filter((department) => !visited.has(department.id))
    .sort((a, b) => a.name.localeCompare(b.name))
    .forEach((department) => rows.push({ department, depth: 0 }));
  return rows;
}

function departmentParentOptions(departmentId = "", selectedParentId = "") {
  const selectedParent = selectedParentId ? getDepartmentById(selectedParentId) : null;
  const options = eligibleParentDepartments(departmentId);
  if (selectedParent && !options.some((department) => department.id === selectedParent.id)) {
    options.push(selectedParent);
  }
  return options.sort((a, b) => a.name.localeCompare(b.name));
}

function renderDepartmentParentOptions(departmentId = "", selectedParentId = "") {
  return [
    `<option value="">None - parent department</option>`,
    ...departmentParentOptions(departmentId, selectedParentId).map(
      (department) =>
        `<option value="${escapeAttribute(department.id)}"${department.id === selectedParentId ? " selected" : ""}>${escapeHtml(department.name)}</option>`
    )
  ].join("");
}

function syncJobsWithDepartments() {
  state.jobs = state.jobs.map((job) => {
    const department = getDepartmentById(job.department_id);
    const subdepartment = getDepartmentById(job.subdepartment_id);

    if (subdepartment?.parent_id) {
      const parent = getDepartmentById(subdepartment.parent_id);
      return {
        ...job,
        department_id: parent?.id || "",
        department: parent?.name || job.department || "General",
        subdepartment_id: subdepartment.id,
        subdepartment: subdepartment.name
      };
    }

    if (department?.parent_id) {
      const parent = getDepartmentById(department.parent_id);
      return {
        ...job,
        department_id: parent?.id || "",
        department: parent?.name || job.department || "General",
        subdepartment_id: department.id,
        subdepartment: department.name
      };
    }

    if (department) {
      return {
        ...job,
        department_id: department.id,
        department: department.name,
        subdepartment_id:
          subdepartment && subdepartment.parent_id === department.id ? subdepartment.id : "",
        subdepartment:
          subdepartment && subdepartment.parent_id === department.id ? subdepartment.name : ""
      };
    }

    if (subdepartment && !subdepartment.parent_id) {
      return {
        ...job,
        department_id: subdepartment.id,
        department: subdepartment.name,
        subdepartment_id: "",
        subdepartment: ""
      };
    }

    return {
      ...job,
      department_id: job.department_id && !department ? "" : job.department_id,
      department: job.department_id && !department ? "General" : job.department,
      subdepartment_id: job.subdepartment_id && !subdepartment ? "" : job.subdepartment_id,
      subdepartment: job.subdepartment_id && !subdepartment ? "" : job.subdepartment
    };
  });
}

function findParentDepartmentForJob(job) {
  const byId = getDepartmentById(job.department_id);
  if (byId && !byId.parent_id) return byId;

  const byName = parentDepartments().find((department) => department.name === job.department);
  if (byName) return byName;

  return job.department
    ? { id: `legacy-${job.department}`, name: job.department, parent_id: null, status: "active" }
    : null;
}

function findSubdepartmentForJob(job) {
  return getDepartmentById(job.subdepartment_id) || null;
}

async function loadSupabaseData() {
  if (!hasSupabase) return;

  try {
    await loadJobBoardSettings();
    await BHCPageBuilderApp.load();
    if (state.session?.accessToken) await loadCurrentProfile();
    await loadDepartments();
    if (state.session?.accessToken) {
      await loadPipelineSettings();
      await loadWorkflows();
    }

    let jobs = [];
    try {
      jobs = await supabaseSelect(
        "jobs",
        "select=id,title,department,department_id,subdepartment,subdepartment_id,location,work_type,status,hiring_manager,workflow_id,recruiter_name,review_lead,team_members,application_summary,summary_requirement,resume_requirement,cover_letter_requirement,phone_requirement,custom_question_requirement,require_resume,require_cover_letter,require_phone,application_question,summary,salary_range,salary_min,salary_max,job_description,requirements,benefits,seo_title,seo_description,seo_keywords,review_days,remote,skills,posted_at&order=posted_at.desc"
      );
    } catch (error) {
      try {
        jobs = await supabaseSelect(
          "jobs",
          "select=id,title,department,department_id,subdepartment,subdepartment_id,location,work_type,status,hiring_manager,summary,salary_range,review_days,remote,skills,posted_at&order=posted_at.desc"
        );
      } catch (fallbackError) {
        jobs = await supabaseSelect(
          "jobs",
          "select=id,title,department,location,work_type,status,hiring_manager,summary,salary_range,review_days,remote,skills,posted_at&order=posted_at.desc"
        );
      }
    }
    setConnection(true, "Supabase connected");

    if (Array.isArray(jobs) && jobs.length) {
      state.jobs = jobs.map((job) => ({
        ...job,
        workflow_id: job.workflow_id || defaultWorkflow(job.department_id).id,
        recruiter_name: job.recruiter_name || "",
        review_lead: job.review_lead || "",
        team_members: job.team_members || "",
        application_summary: job.application_summary || "Resume and contact information are requested for this role.",
        summary_requirement: normalizeRequirement(job.summary_requirement, "optional"),
        resume_requirement: normalizeRequirement(job.resume_requirement, job.require_resume === false ? "optional" : "mandatory"),
        cover_letter_requirement: normalizeRequirement(
          job.cover_letter_requirement,
          job.require_cover_letter ? "mandatory" : "optional"
        ),
        phone_requirement: normalizeRequirement(job.phone_requirement, job.require_phone === false ? "optional" : "mandatory"),
        custom_question_requirement: normalizeRequirement(job.custom_question_requirement, "mandatory"),
        require_resume: job.require_resume !== false,
        require_cover_letter: Boolean(job.require_cover_letter),
        require_phone: job.require_phone !== false,
        application_question: job.application_question || "",
        job_description: job.job_description || job.summary || "",
        requirements: job.requirements || "",
        benefits: job.benefits || "",
        seo_keywords: parseKeywords(job.seo_keywords || job.skills || []),
        skills: Array.isArray(job.skills) ? job.skills : parseKeywords(job.skills),
        applicants: demoApplications.filter((application) => application.job_id === job.id).length,
        interviews: demoApplications.filter(
          (application) => application.job_id === job.id && application.status === "interview"
        ).length,
        status: normalizeJobStatus(job.status)
      }));
      syncJobsWithDepartments();
      state.selectedJobId = state.jobs.find((job) => job.status === "published")?.id || state.jobs[0].id;
      setConnection(true, "Supabase public data");
    }

    if (state.session?.accessToken) {
      const applications = await supabaseSelect(
        "applications",
        "select=id,job_id,applicant_id,full_name,email,phone,geographical_area,resume_url,resume_file_name,cover_note,application_answers,status,score,source,applied_at&order=applied_at.desc",
        true
      );
      if (Array.isArray(applications)) {
        state.applications = applications.map((application) => ({
          ...application,
          applied_at: application.applied_at?.slice(0, 10),
          candidate_summary_response: application.application_answers?.["Candidate summary"] || "",
          recruiter: "Assigned"
        }));
        setConnection(true, "Supabase HR connected");
      }
      await loadCommunicationData();
      await loadOnboardingData();
      await loadActivityData();
    }
  } catch (error) {
    setConnection(Boolean(state.session?.accessToken), state.session?.accessToken ? "HR session limited" : "Demo data");
  }
}

async function loadCurrentProfile() {
  if (!state.session?.userId) return;

  try {
    let profiles = [];
    try {
      profiles = await supabaseSelect(
        "profiles",
        `select=full_name,email,role,title,department,avatar_url,is_super_admin&id=eq.${encodeURIComponent(state.session.userId)}&limit=1`,
        true
      );
    } catch (error) {
      profiles = await supabaseSelect(
        "profiles",
        `select=full_name,email,role,title,department&id=eq.${encodeURIComponent(state.session.userId)}&limit=1`,
        true
      );
    }

    if (profiles[0]) {
      state.profile = normalizeProfile({ ...state.profile, ...profiles[0], is_super_admin: profiles[0].is_super_admin === true });
      state.role = state.profile.role;
      state.superAdminVerifiedFor = state.session.userId;
      saveLocalProfile(state.profile);
    }
  } catch (error) {
    return;
  }
}

async function loadDepartments() {
  try {
    const departments = await supabaseSelect(
      "departments",
      "select=id,name,parent_id,status&order=name.asc"
    );
    if (Array.isArray(departments) && departments.length) {
      state.departments = normalizeDepartments(departments);
      saveLocalDepartments(state.departments);
    }
  } catch (error) {
    return;
  }
}

async function loadJobBoardSettings() {
  try {
    const [settings] = await supabaseSelect(
      "job_board_settings",
      "select=id,hero_image_url,hero_eyebrow,hero_title,hero_subtitle,overlay_opacity&id=eq.default&limit=1"
    );
    if (settings) {
      state.boardSettings = normalizeBoardSettings(settings);
      saveLocalBoardSettings(state.boardSettings);
    }
  } catch (error) {
    return;
  }
}

async function loadPipelineSettings() {
  try {
    const [settings] = await supabaseSelect(
      "pipeline_settings",
      "select=id,stages&limit=1",
      true
    );
    if (settings) {
      state.pipelineSettings = normalizePipelineSettings(settings);
      saveLocalPipelineSettings(state.pipelineSettings);
    }
  } catch (error) {
    return;
  }
}

async function loadWorkflows() {
  try {
    let workflows = [];
    try {
      workflows = await supabaseSelect(
        "workflows",
        "select=id,name,status,stages,department_ids,created_at,updated_at&order=name.asc",
        true
      );
    } catch (error) {
      workflows = await supabaseSelect(
        "workflows",
        "select=id,name,status,stages,created_at,updated_at&order=name.asc",
        true
      );
    }
    if (Array.isArray(workflows) && workflows.length) {
      state.workflows = normalizeWorkflows(workflows);
      saveLocalWorkflows(state.workflows);
    }
  } catch (error) {
    return;
  }
}

async function loadCommunicationData() {
  if (!hasSupabase || !state.session?.accessToken) return;

  try {
    let templates = [];
    try {
      templates = await supabaseSelect(
        "communication_templates",
        "select=id,name,subject,body,category,template_type,status,archived_at,created_at,updated_at&order=name.asc",
        true
      );
    } catch (error) {
      templates = await supabaseSelect(
        "communication_templates",
        "select=id,name,subject,body,category,status,archived_at,created_at,updated_at&order=name.asc",
        true
      );
    }
    const [rules, accounts, communications] = await Promise.all([
      supabaseSelect(
        "automation_rules",
        "select=id,name,trigger_event,pipeline_stage,template_id,sender_account_id,sender_email,reply_to,delay_minutes,status,action_type,action_config,created_at,updated_at&order=name.asc",
        true
      ),
      supabaseSelect(
        "sender_accounts",
        "select=id,name,email,reply_to,provider,status,dns_status,created_at,updated_at&order=name.asc",
        true
      ),
      supabaseSelect(
        "communication_events",
        "select=id,application_id,job_id,candidate_name,candidate_email,template_id,automation_rule_id,trigger_event,direction,send_type,subject,body,sender_email,reply_to,status,delivery_status,provider,provider_message_id,error_message,queued_at,send_after,sent_at,created_at&order=created_at.desc&limit=500",
        true
      )
    ]);

    if (Array.isArray(templates) && templates.length) {
      state.communicationTemplates = normalizeCommunicationTemplates(templates);
      saveLocalCommunicationTemplates(state.communicationTemplates);
    }
    if (Array.isArray(rules) && rules.length) {
      state.automationRules = normalizeAutomationRules(rules);
      saveLocalAutomationRules(state.automationRules);
    }
    if (Array.isArray(accounts) && accounts.length) {
      state.senderAccounts = normalizeSenderAccounts(accounts);
      saveLocalSenderAccounts(state.senderAccounts);
    }
    if (Array.isArray(communications)) {
      state.communications = normalizeCommunications(communications);
      saveLocalCommunications(state.communications);
    }
  } catch (error) {
    return;
  }
}

async function loadActivityData() {
  if (!hasSupabase || !state.session?.accessToken) return;

  try {
    const events = await supabaseSelect(
      "activity_events",
      "select=id,actor_id,job_id,application_id,event_type,event_body,created_at&order=created_at.desc&limit=500",
      true
    );
    if (Array.isArray(events)) {
      state.activityEvents = normalizeActivityEvents([...events, ...state.activityEvents]);
      saveLocalActivityEvents(state.activityEvents);
    }
  } catch (error) {
    return;
  }
}

async function loadOnboardingData() {
  if (!hasSupabase || !state.session?.accessToken) return;

  try {
    const [records, documents] = await Promise.all([
      supabaseSelect(
        "onboarding_records",
        "select=application_id,employee_id,department_id,department_name,manager_name,reports_to,start_date,work_location,employment_type,created_at,updated_at",
        true
      ),
      supabaseSelect(
        "onboarding_documents",
        "select=id,application_id,file_name,file_type,file_size,storage_bucket,storage_path,matched_type_ids,scan_summary,status,uploaded_at,created_at,updated_at&order=uploaded_at.desc",
        true
      )
    ]);

    const recordsByApplication = new Map(
      (Array.isArray(records) ? records : []).map((record) => [
        String(record.application_id),
        normalizeOnboardingRecord(record)
      ])
    );
    state.applications = state.applications.map((application) => {
      const onboarding = recordsByApplication.get(String(application.id));
      return onboarding ? { ...application, onboarding } : application;
    });
    state.onboardingDocuments = Array.isArray(documents)
      ? documents.map(normalizeOnboardingDocument)
      : [];
  } catch (error) {
    return;
  }
}

function readInitialSession() {
  if (["applicant", "recovery"].includes(new URLSearchParams(location.search).get("auth"))) return null;
  const hashParams = new URLSearchParams(location.hash.startsWith("#") ? location.hash.slice(1) : "");
  if (hashParams.get("type") === "recovery") return null;
  const accessToken = hashParams.get("access_token");
  const refreshToken = hashParams.get("refresh_token");

  if (accessToken) {
    const session = {
      accessToken,
      refreshToken,
      email: "",
      expiresAt: hashParams.get("expires_at") || ""
    };
    sessionStorage.setItem("bhc-session", JSON.stringify(session));
    history.replaceState(null, "", "#hr");
    return session;
  }

  try {
    return JSON.parse(sessionStorage.getItem("bhc-session") || "null");
  } catch (error) {
    return null;
  }
}

function readInitialRecoverySession() {
  const query = new URLSearchParams(location.search);
  const hash = new URLSearchParams(location.hash.startsWith("#") ? location.hash.slice(1) : "");
  if (query.get("auth") === "recovery" || hash.get("type") === "recovery") {
    const accessToken = hash.get("access_token");
    if (accessToken && hash.get("type") === "recovery") {
      const session = { accessToken, refreshToken: hash.get("refresh_token") || "" };
      sessionStorage.setItem("bhc-recovery-session", JSON.stringify(session));
      history.replaceState(null, "", `${location.pathname}#resetPassword`);
      return session;
    }
    history.replaceState(null, "", `${location.pathname}#resetPassword`);
  }
  try { return JSON.parse(sessionStorage.getItem("bhc-recovery-session") || "null"); }
  catch (error) { return null; }
}

function readInitialApplicantSession() {
  const isApplicantCallback = new URLSearchParams(location.search).get("auth") === "applicant";
  const hashParams = new URLSearchParams(location.hash.startsWith("#") ? location.hash.slice(1) : "");
  if (isApplicantCallback && hashParams.get("access_token")) {
    const session = {
      accessToken: hashParams.get("access_token"),
      refreshToken: hashParams.get("refresh_token") || "",
      userId: "",
      email: ""
    };
    sessionStorage.setItem("bhc-applicant-session", JSON.stringify(session));
    history.replaceState(null, "", `${location.pathname}#account`);
    return session;
  }
  try {
    return JSON.parse(sessionStorage.getItem("bhc-applicant-session") || "null");
  } catch (error) {
    return null;
  }
}

function readInitialStaffSession() {
  try { return JSON.parse(sessionStorage.getItem("bhc-staff-session") || "null"); }
  catch (error) { return null; }
}

function saveApplicantSession(session) {
  state.applicantSession = session;
  if (session) sessionStorage.setItem("bhc-applicant-session", JSON.stringify(session));
  else sessionStorage.removeItem("bhc-applicant-session");
}

function saveStaffSession(session) {
  state.staffSession = session;
  if (session) sessionStorage.setItem("bhc-staff-session", JSON.stringify(session));
  else sessionStorage.removeItem("bhc-staff-session");
}

function saveSession(session) {
  state.session = session;
  if (session) sessionStorage.setItem("bhc-session", JSON.stringify(session));
  else sessionStorage.removeItem("bhc-session");
}

async function refreshCurrentUser() {
  if (!hasSupabase || !state.session?.accessToken) return;

  const response = await fetch(`${env.supabaseUrl}/auth/v1/user`, {
    headers: {
      apikey: env.supabaseAnonKey,
      Authorization: `Bearer ${state.session.accessToken}`
    }
  });

  if (!response.ok) {
    saveSession(null);
    return;
  }

  const user = await response.json();
  saveSession({
    ...state.session,
    userId: user.id || state.session.userId || "",
    email: user.email || state.session.email || "",
    mustChangePassword: user.user_metadata?.must_change_password === true
  });
  state.profile = normalizeProfile({
    ...state.profile,
    email: user.email || state.profile.email,
    full_name: state.profile.full_name || user.user_metadata?.full_name || ""
  });
  saveLocalProfile(state.profile);
}

function applicantAuthAvailable() {
  return hasSupabase && location.protocol !== "file:";
}

function applicantHeaders(contentType = "application/json") {
  return {
    apikey: env.supabaseAnonKey,
    Authorization: `Bearer ${state.applicantSession?.accessToken || env.supabaseAnonKey}`,
    ...(contentType ? { "Content-Type": contentType } : {})
  };
}

function normalizeApplicantProfile(profile = {}) {
  const fullName = String(profile.full_name || "").trim();
  const nameParts = fullName ? candidateNameParts(fullName) : { first: "", last: "" };
  return {
    first_name: String(profile.first_name || nameParts.first || "").trim(),
    last_name: String(profile.last_name || nameParts.last || "").trim(),
    email: String(profile.email || state.applicantSession?.email || "").trim(),
    phone: String(profile.phone || "").trim(),
    geographical_area: String(profile.geographical_area || "").trim(),
    resume_path: String(profile.resume_path || "").trim(),
    resume_file_name: String(profile.resume_file_name || "").trim(),
    resume_mime_type: String(profile.resume_mime_type || "").trim(),
    role: String(profile.role || "")
  };
}

function applicantFullName() {
  const profile = state.applicantProfile || {};
  return [profile.first_name, profile.last_name].filter(Boolean).join(" ").trim();
}

function applicantProfileComplete() {
  const profile = state.applicantProfile;
  return Boolean(profile?.first_name && profile?.last_name && profile?.email && profile?.phone && profile?.geographical_area);
}

function renderApplicantAccount() {
  const signedIn = Boolean(state.applicantSession?.accessToken && state.applicantProfile?.role === "applicant");
  $("#applicantSignedOut").hidden = signedIn;
  $("#applicantSignedIn").hidden = !signedIn;
  $("#applicantSignInForm").hidden = state.applicantAccountMode !== "signin";
  $("#applicantSignUpForm").hidden = state.applicantAccountMode !== "signup";
  $("#showApplicantSignIn").classList.toggle("is-active", state.applicantAccountMode === "signin");
  $("#showApplicantSignUp").classList.toggle("is-active", state.applicantAccountMode === "signup");
  $("#applicantAccountButton").textContent = signedIn ? "My applicant profile" : "Applicant account";
  $("#jobBoardAccountButton").textContent = signedIn ? "Edit my profile" : "Sign in or create account";
  $("#myApplicationsButton").hidden = !signedIn;
  $("#applicantAccountStatus").textContent = signedIn
    ? `Signed in as ${state.applicantProfile.email}. Your profile details will be used when you apply.`
    : "Create an applicant account to save your details and apply.";
  $("#returnToApplication").hidden = !state.pendingApplicationJobId;
  $("#applicantApplyPrompt").hidden = !state.pendingApplicationJobId;
  $("#continueAsGuest").hidden = !state.pendingApplicationJobId;
  if (!signedIn) return;

  const profile = state.applicantProfile;
  const form = $("#applicantProfileForm");
  form.elements.first_name.value = profile.first_name;
  form.elements.last_name.value = profile.last_name;
  form.elements.email.value = profile.email;
  form.elements.phone.value = profile.phone;
  form.elements.geographical_area.value = profile.geographical_area;
  $("#applicantSignedInEmail").textContent = profile.email;
  $("#applicantResumeStatus").textContent = profile.resume_path
    ? `Saved resume: ${profile.resume_file_name || "Uploaded resume"}`
    : "No resume uploaded yet. Add a PNG, JPEG, DOC, DOCX, or PDF before applying to a job that requires one.";
}

function showApplicantAccount(mode = "signin") {
  state.applicantAccountMode = mode;
  renderApplicantAccount();
  showView("account");
  $(state.applicantSession?.accessToken ? "#applicantProfileForm input[name='first_name']" : "#applicantSignInForm input[name='email']")?.focus();
}

function showApplicantChoice() {
  const overlay = $("#applicantTypeOverlay");
  overlay.hidden = false;
  $("#chooseInternalApplicant").focus();
}

function closeApplicantChoice() {
  $("#applicantTypeOverlay").hidden = true;
}

async function exchangeStaffCareersSession(purpose, accessToken) {
  const response = await fetchWithTimeout("/.netlify/functions/staff-careers-session", {
    method: "POST",
    headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
    body: JSON.stringify({ purpose })
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || "Shared sign-in could not be completed.");
  return result;
}

async function staffPasswordResetRequired(accessToken) {
  const response = await fetchWithTimeout(`${STAFFING_AUTH_URL}/rest/v1/rpc/staff_portal_password_reset_required`, {
    method: "POST",
    headers: {
      apikey: STAFFING_PUBLIC_KEY,
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json"
    },
    body: "{}"
  });
  if (!response.ok) throw new Error("Your staff account could not be verified. Please try again.");
  return await response.json() === true;
}

function staffPortalResetMessage() {
  return `Your temporary password must be changed in the Bright Harbor Staff Portal: ${STAFF_PORTAL_URL}`;
}

async function finishInternalApplicantSignIn() {
  const result = await exchangeStaffCareersSession("applicant", state.staffSession.accessToken);
  saveSession(null);
  renderAuthPanel();
  saveApplicantSession({
    accessToken: result.access_token,
    refreshToken: result.refresh_token || "",
    userId: result.user?.id || "",
    email: result.user?.email || ""
  });
  state.guestApplicationMode = false;
  await loadApplicantProfile();
  state.staffPurpose = "";
  if (state.pendingApplicationJobId && applicantProfileComplete()) returnToPendingApplication();
  else showView("account");
}

async function handleInternalApplicantSignIn(event) {
  event.preventDefault();
  if (!hasStaffingAuth) {
    showMessage("#internalApplicantMessage", "Staff sign-in is not configured yet.");
    return;
  }
  const form = event.currentTarget;
  const button = form.querySelector("button[type='submit']");
  button.disabled = true;
  try {
    const email = String(form.elements.email.value || "").trim().toLowerCase();
    const password = String(form.elements.password.value || "");
    const response = await fetch(`${env.staffingSupabaseUrl}/auth/v1/token?grant_type=password`, {
      method: "POST",
      headers: { apikey: env.staffingSupabaseAnonKey, "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error("Check your Staffing email and password.");
    if (await staffPasswordResetRequired(result.access_token)) throw new Error(staffPortalResetMessage());
    saveStaffAuthResult(result);
    state.staffSession.passwordResetRequired = false;
    saveStaffSession(state.staffSession);
    state.staffPurpose = "applicant";
    form.reset();
    const next = staffViewForSession();
    if (next === "staffPassword" || next === "staffPrograms") {
      await loadStaffProfile().catch(() => {});
      showView(next);
      return;
    }
    await finishInternalApplicantSignIn();
  } catch (error) {
    showMessage("#internalApplicantMessage", error.message || "Staff verification failed.");
  } finally { button.disabled = false; }
}

async function loadMyApplications() {
  if (!state.applicantSession?.userId) return;
  const applicantId = encodeURIComponent(state.applicantSession.userId);
  const [submittedResult, draftResult] = await Promise.allSettled([
    fetch(`${env.supabaseUrl}/rest/v1/applications?select=id,job_id,status,applied_at&applicant_id=eq.${applicantId}&order=applied_at.desc`, { headers: applicantHeaders("") }).then(async (response) => {
      if (!response.ok) throw new Error("Submitted applications could not be loaded.");
      return response.json();
    }),
    fetch(`${env.supabaseUrl}/rest/v1/application_drafts?select=id,job_id,answers,updated_at&applicant_id=eq.${applicantId}&order=updated_at.desc`, { headers: applicantHeaders("") }).then(async (response) => {
      if (!response.ok) throw new Error("Run the application drafts migration in Supabase to save drafts.");
      return response.json();
    })
  ]);
  state.applicantApplications = submittedResult.status === "fulfilled" ? submittedResult.value : [];
  state.applicationDrafts = draftResult.status === "fulfilled" ? draftResult.value : [];
  renderMyApplications();
  if (submittedResult.status === "rejected" || draftResult.status === "rejected") {
    showMessage("#myApplicationsMessage", [submittedResult, draftResult].filter((result) => result.status === "rejected").map((result) => result.reason.message).join(" "));
  }
}

function renderMyApplications() {
  const list = $("#myApplicationsList");
  const entries = [
    ...state.applicationDrafts.map((item) => ({ ...item, draft: true, date: item.updated_at })),
    ...state.applicantApplications.map((item) => ({ ...item, draft: false, date: item.applied_at }))
  ].sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
  list.innerHTML = entries.length ? entries.map((item) => {
    const job = state.jobs.find((entry) => entry.id === item.job_id);
    return `<article class="my-application-row"><div><h2>${escapeHtml(job?.title || "Job application")}</h2><p>${item.draft ? "Draft" : escapeHtml(formatStatus(item.status || "Submitted"))} · ${escapeHtml(String(item.date || "").slice(0, 10))}</p></div>${item.draft ? `<button class="secondary-action small" type="button" data-resume-draft="${escapeHtml(item.id)}">Continue draft</button>` : ""}</article>`;
  }).join("") : `<p>No applications yet. Browse jobs to get started.</p>`;
}

function openApplicationDraft(id) {
  const draft = state.applicationDrafts.find((item) => item.id === id);
  if (!draft) return;
  const job = state.jobs.find((item) => item.id === draft.job_id);
  if (!job || job.status !== "published") {
    showMessage("#myApplicationsMessage", "This job is no longer open, so its draft cannot be continued.");
    return;
  }
  state.selectedJobId = job.id;
  state.jobDetailOpen = true;
  state.applicationOpen = true;
  showView("applicant");
  renderApplicantPortal();
  const form = $("#applicationForm");
  for (const name of ["candidate_summary_response", "cover_note", "custom_question_response"]) {
    if (form.elements[name]) form.elements[name].value = String(draft.answers?.[name] || "");
  }
  $("#applicationPanel").scrollIntoView({ behavior: "smooth", block: "start" });
}

async function saveApplicationDraft() {
  if (!state.applicantSession?.accessToken || !state.applicantProfile) {
    state.pendingApplicationJobId = state.selectedJobId;
    showApplicantChoice();
    return;
  }
  const form = $("#applicationForm");
  const data = Object.fromEntries(new FormData(form));
  const payload = {
    applicant_id: state.applicantSession.userId,
    job_id: state.selectedJobId,
    answers: Object.fromEntries(["candidate_summary_response", "cover_note", "custom_question_response"].map((key) => [key, String(data[key] || "").trim()]))
  };
  try {
    const response = await fetch(`${env.supabaseUrl}/rest/v1/application_drafts?on_conflict=applicant_id,job_id`, {
      method: "POST",
      headers: { ...applicantHeaders(), Prefer: "resolution=merge-duplicates,return=representation" },
      body: JSON.stringify(payload)
    });
    if (!response.ok) throw new Error("Draft could not be saved. Run the application drafts migration in Supabase.");
    await loadMyApplications();
    showMessage("#applicationMessage", "Draft saved. Find it under My Applications.");
  } catch (error) { showMessage("#applicationMessage", error.message); }
}

async function loadApplicantProfile() {
  if (!state.applicantSession?.accessToken || !state.applicantSession?.userId) return;
  const query = `select=first_name,last_name,full_name,email,phone,geographical_area,resume_path,resume_file_name,resume_mime_type,role&id=eq.${encodeURIComponent(state.applicantSession.userId)}&limit=1`;
  const response = await fetch(`${env.supabaseUrl}/rest/v1/profiles?${query}`, {
    headers: applicantHeaders("")
  });
  if (!response.ok) throw new Error("Applicant profile could not be loaded. Run the applicant accounts migration in Supabase.");
  const [profile] = await response.json();
  if (!profile) throw new Error("Applicant profile was not found.");
  if (profile.role !== "applicant") throw new Error("Use Hiring Team sign in for this account.");
  state.applicantProfile = normalizeApplicantProfile(profile);
  await loadMyApplications();
  renderApplicantAccount();
  renderApplicantPortal();
}

async function refreshApplicantUser() {
  if (!applicantAuthAvailable() || !state.applicantSession?.accessToken) return;
  const response = await fetch(`${env.supabaseUrl}/auth/v1/user`, {
    headers: applicantHeaders("")
  });
  if (!response.ok) {
    saveApplicantSession(null);
    state.applicantProfile = null;
    return;
  }
  const user = await response.json();
  saveApplicantSession({
    ...state.applicantSession,
    userId: user.id || state.applicantSession.userId || "",
    email: user.email || state.applicantSession.email || ""
  });
  try {
    await loadApplicantProfile();
    saveSession(null);
    renderAuthPanel();
  } catch (error) {
    saveApplicantSession(null);
    state.applicantProfile = null;
    showMessage("#applicantSignInMessage", error.message);
  }
}

async function handleApplicantSignIn(event) {
  event.preventDefault();
  if (!applicantAuthAvailable()) {
    showMessage("#applicantSignInMessage", "Open the site through its local server or deployed URL with Supabase configured.");
    return;
  }
  const form = event.currentTarget;
  const email = String(form.elements.email.value || "").trim().toLowerCase();
  const password = String(form.elements.password.value || "");
  if (!form.elements.email.validity.valid || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 8 || password.length > 12) {
    showMessage("#applicantSignInMessage", "Enter a valid email address and an 8–12 character password.");
    return;
  }
  const button = form.querySelector("button[type='submit']");
  button.disabled = true;
  try {
    const response = await fetchWithTimeout(`${env.supabaseUrl}/auth/v1/token?grant_type=password`, {
      method: "POST",
      headers: { apikey: env.supabaseAnonKey, "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error_description || result.msg || result.message || "Sign in failed.");
    saveSession(null);
    renderAuthPanel();
    saveApplicantSession({
      accessToken: result.access_token,
      refreshToken: result.refresh_token || "",
      userId: result.user?.id || "",
      email: result.user?.email || email
    });
    state.guestApplicationMode = false;
    await loadApplicantProfile();
    form.reset();
    if (state.pendingApplicationJobId && applicantProfileComplete()) returnToPendingApplication();
  } catch (error) {
    saveApplicantSession(null);
    state.applicantProfile = null;
    showMessage("#applicantSignInMessage", error.message || "Sign in failed.");
  } finally {
    button.disabled = false;
    renderApplicantAccount();
  }
}

async function handleApplicantSignUp(event) {
  event.preventDefault();
  if (!applicantAuthAvailable()) {
    showMessage("#applicantSignUpMessage", "Open the site through its local server or deployed URL with Supabase configured.");
    return;
  }
  const form = event.currentTarget;
  const data = Object.fromEntries(new FormData(form));
  const email = String(data.email || "").trim().toLowerCase();
  const firstName = String(data.first_name || "").trim();
  const lastName = String(data.last_name || "").trim();
  if (!form.elements.email.validity.valid || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || String(data.password || "").length < 8 || String(data.password || "").length > 12) {
    showMessage("#applicantSignUpMessage", "Enter a valid email address and an 8–12 character password.");
    return;
  }
  const button = form.querySelector("button[type='submit']");
  button.disabled = true;
  try {
    const redirectTo = `${location.origin}${location.pathname}?auth=applicant`;
    const response = await fetchWithTimeout(`${env.supabaseUrl}/auth/v1/signup?redirect_to=${encodeURIComponent(redirectTo)}`, {
      method: "POST",
      headers: { apikey: env.supabaseAnonKey, "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        password: String(data.password || ""),
        data: {
          first_name: firstName,
          last_name: lastName,
          full_name: `${firstName} ${lastName}`,
          phone: String(data.phone || "").trim(),
          geographical_area: String(data.geographical_area || "").trim()
        }
      })
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error_description || result.msg || result.message || "Account could not be created.");
    form.reset();
    if (result.access_token) {
      saveSession(null);
      renderAuthPanel();
      saveApplicantSession({
        accessToken: result.access_token,
        refreshToken: result.refresh_token || "",
        userId: result.user?.id || "",
        email: result.user?.email || email
      });
      await loadApplicantProfile();
      showMessage("#applicantProfileMessage", "Account created. Upload your resume to complete your profile.");
    } else {
      showMessage("#applicantSignUpMessage", "Check your email to confirm your account. Then sign in and upload your resume.");
    }
  } catch (error) {
    saveApplicantSession(null);
    state.applicantProfile = null;
    showMessage("#applicantSignUpMessage", error.message || "Account could not be created.");
  } finally {
    button.disabled = false;
    renderApplicantAccount();
  }
}

const applicantResumeTypes = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  pdf: "application/pdf"
};

async function uploadApplicantResume(file) {
  const extension = String(file.name || "").split(".").pop().toLowerCase();
  const mimeType = applicantResumeTypes[extension];
  if (!mimeType || (file.type && file.type !== mimeType && file.type !== "application/octet-stream")) {
    throw new Error("Choose a PNG, JPEG, DOC, DOCX, or PDF resume.");
  }
  if (file.size > 10485760) throw new Error("Resume files must be 10 MB or smaller.");
  if (!file.size) throw new Error("Choose a non-empty resume file.");
  const path = `${state.applicantSession.userId}/${crypto.randomUUID()}.${extension}`;
  const response = await fetch(storageObjectUrl(applicantResumeBucket, path), {
    method: "POST",
    headers: applicantHeaders(mimeType),
    body: file
  });
  if (!response.ok) throw new Error("Resume upload failed. Check the private resume bucket and its policies.");
  return { path, fileName: file.name, mimeType };
}

async function handleApplicantProfileSave(event) {
  event.preventDefault();
  if (!state.applicantSession?.userId || !state.applicantProfile) return;
  const form = event.currentTarget;
  const firstName = form.elements.first_name.value.trim();
  const lastName = form.elements.last_name.value.trim();
  const payload = {
    first_name: firstName,
    last_name: lastName,
    full_name: `${firstName} ${lastName}`,
    phone: form.elements.phone.value.trim(),
    geographical_area: form.elements.geographical_area.value.trim()
  };
  const button = form.querySelector("button[type='submit']");
  button.disabled = true;
  try {
    const file = form.elements.resume.files?.[0];
    if (file) {
      const uploaded = await uploadApplicantResume(file);
      payload.resume_path = uploaded.path;
      payload.resume_file_name = uploaded.fileName;
      payload.resume_mime_type = uploaded.mimeType;
    }
    const response = await fetch(`${env.supabaseUrl}/rest/v1/profiles?id=eq.${encodeURIComponent(state.applicantSession.userId)}`, {
      method: "PATCH",
      headers: { ...applicantHeaders(), Prefer: "return=representation" },
      body: JSON.stringify(payload)
    });
    if (!response.ok) throw new Error("Profile could not be saved. Run the applicant accounts migration in Supabase.");
    const [profile] = await response.json();
    if (!profile) throw new Error("Profile could not be saved. Please sign in again.");
    state.applicantProfile = normalizeApplicantProfile(profile);
    form.elements.resume.value = "";
    renderApplicantAccount();
    renderApplicantPortal();
    showMessage("#applicantProfileMessage", "Profile saved.");
  } catch (error) {
    showMessage("#applicantProfileMessage", error.message || "Profile could not be saved.");
  } finally {
    button.disabled = false;
  }
}

async function handleApplicantSignOut() {
  if (state.applicantSession?.accessToken && applicantAuthAvailable()) {
    await fetch(`${env.supabaseUrl}/auth/v1/logout`, { method: "POST", headers: applicantHeaders("") }).catch(() => null);
  }
  saveApplicantSession(null);
  state.applicantProfile = null;
  state.applicantApplications = [];
  state.applicationDrafts = [];
  state.pendingApplicationJobId = "";
  state.guestApplicationMode = false;
  state.applicantAccountMode = "signin";
  renderApplicantAccount();
  renderApplicantPortal();
  showView("applicant");
}

function returnToPendingApplication() {
  const job = state.jobs.find((item) => item.id === state.pendingApplicationJobId);
  if (!job || !state.applicantSession?.accessToken || !applicantProfileComplete()) return;
  const resumeRequirement = requirementForJob(job, "resume_requirement", "require_resume", "mandatory");
  if (isMandatoryRequirement(resumeRequirement) && !state.applicantProfile.resume_path) {
    showMessage("#applicantProfileMessage", "Upload your resume to continue this application.");
    return;
  }
  state.selectedJobId = job.id;
  state.jobDetailOpen = true;
  state.applicationOpen = true;
  state.pendingApplicationJobId = "";
  showView("applicant");
  renderApplicantPortal();
  $("#applicationPanel").scrollIntoView({ behavior: "smooth", block: "start" });
}

function setConnection(isLive, label) {
  const status = $("#connectionStatus");
  status.classList.toggle("is-live", isLive);
  $("span:last-child", status).textContent = label;
}

function showView(view, updateHash = true) {
  $("#applicantTypeOverlay").hidden = true;
  let targetView = view === "hr"
    ? !state.session?.accessToken ? "login" : state.session.mustChangePassword ? "resetPassword" : "hr"
    : view;
  if (["staffLogin", "staffPassword", "staffPrograms", "staffHome"].includes(view)) {
    const next = staffViewForSession();
    targetView = view === "staffPrograms" && next === "staffHome" ? "staffPrograms" : next;
  }
  state.currentView = targetView;

  if (targetView === "resetPassword") {
    const temporaryPassword = Boolean(state.session?.accessToken && state.session.mustChangePassword);
    $("#resetPasswordHeading").textContent = temporaryPassword ? "Create your own password" : "Choose a new password";
    $("#resetPasswordDescription").textContent = temporaryPassword
      ? "Your temporary password worked. Create a new password before opening the hiring workspace."
      : "Enter a new password for your Bright Harbor account.";
    $("#backToLoginFromReset").hidden = temporaryPassword;
  }

  $$(".view").forEach((section) => section.classList.remove("is-active"));
  $(`#${targetView}View`)?.classList.add("is-active");

  renderWorkspaceTabs(targetView);

  if (updateHash) {
    history.replaceState(null, "", `#${targetView}`);
  }
}

function renderWorkspaceTabs(activeView = state.currentView) {
  $$(".tab").forEach((tab) => {
    const tabView = tab.dataset.view;
    let isActive = tabView === activeView || (tabView === "applicant" && activeView === "account");
    if (tabView === "hr") {
      isActive =
        activeView === "login" ||
        (activeView === "hr" && state.hrSection !== "onboarding");
    }
    if (tabView === "onboarding") {
      isActive =
        activeView === "onboarding" ||
        (activeView === "hr" && state.hrSection === "onboarding");
    }
    if (tabView === "staffLogin") {
      isActive = ["staffLogin", "staffPassword", "staffPrograms", "staffHome"].includes(activeView);
    }
    tab.classList.toggle("is-active", isActive);
  });
}

function uniqueOptions(field, sourceJobs = state.jobs) {
  return ["All", ...new Set(sourceJobs.map((job) => job[field]).filter(Boolean))];
}

function populateFilters() {
  const publishedJobs = state.jobs.filter((job) => job.status === "published");
  fillSelect($("#departmentFilter"), uniqueOptions("department", publishedJobs), state.filters.department);
  fillSelect($("#locationFilter"), uniqueOptions("location", publishedJobs), state.filters.location);
  fillSelect($("#statusFilter"), uniqueOptions("work_type", publishedJobs), state.filters.status);
}

function fillSelect(select, options, selected) {
  select.innerHTML = options
    .map((option) => `<option value="${escapeHtml(option)}">${escapeHtml(option)}</option>`)
    .join("");
  select.value = options.includes(selected) ? selected : "All";
}

function filteredJobs() {
  const query = state.filters.query.trim().toLowerCase();
  return state.jobs
    .filter((job) => {
      if (job.status !== "published") return false;
      const matchesQuery =
        !query ||
        [
          job.title,
          job.department,
          job.location,
          job.summary,
          job.job_description,
          job.requirements,
          job.benefits,
          job.seo_title,
          job.seo_description,
          ...(job.skills || []),
          ...parseKeywords(job.seo_keywords)
        ]
          .join(" ")
          .toLowerCase()
          .includes(query);
      const matchesDepartment =
        state.filters.department === "All" || job.department === state.filters.department;
      const matchesLocation = state.filters.location === "All" || job.location === state.filters.location;
      const matchesStatus = state.filters.status === "All" || job.work_type === state.filters.status;
      return matchesQuery && matchesDepartment && matchesLocation && matchesStatus;
    })
    .sort((a, b) => a.title.localeCompare(b.title));
}

function resetApplicantDrilldown() {
  state.jobDetailOpen = false;
  state.applicationOpen = false;
}

function sanitizeCssUrl(value) {
  return String(value || defaultBoardSettings.hero_image_url).replaceAll("\\", "").replaceAll('"', "").trim();
}

function renderJobBoardHero() {
  const settings = normalizeBoardSettings(state.boardSettings);
  const hero = $("#jobBoardHero");
  hero.style.setProperty("--job-board-hero-image", `url("${sanitizeCssUrl(settings.hero_image_url)}")`);
  hero.style.setProperty("--job-board-overlay", (settings.overlay_opacity / 100).toFixed(2));
  $("#jobBoardEyebrow").textContent = settings.hero_eyebrow;
  $("#applicantHeading").textContent = settings.hero_title;
  $("#jobBoardSubtitle").textContent = settings.hero_subtitle;
}

function departmentOpeningCounts() {
  const counts = new Map();
  state.jobs
    .filter((job) => job.status === "published")
    .forEach((job) => {
      const department = findParentDepartmentForJob(job);
      if (!department) return;
      counts.set(department.name, (counts.get(department.name) || 0) + 1);
    });

  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

function renderDepartmentCards() {
  const cards = departmentOpeningCounts();
  const selected = state.filters.department;
  $("#departmentCards").innerHTML = cards.length
    ? cards
        .map(
          (department) => `
            <button class="department-filter-card${selected === department.name ? " is-selected" : ""}" type="button" data-department-card="${escapeHtml(department.name)}">
              <strong>${escapeHtml(department.name)}</strong>
              <span>${department.count} ${department.count === 1 ? "job" : "jobs"}</span>
            </button>
          `
        )
        .join("")
    : `<div class="empty-state compact">No departments have published openings yet.</div>`;
}

function renderApplicantPortal() {
  const jobs = filteredJobs();
  if (!jobs.some((job) => job.id === state.selectedJobId)) {
    state.selectedJobId = jobs[0]?.id || state.jobs.find((job) => job.status === "published")?.id;
    state.jobDetailOpen = false;
    state.applicationOpen = false;
  }

  renderJobBoardHero();
  BHCPageBuilderApp.renderPublic();
  renderDepartmentCards();
  $("#jobBoardCount").textContent = `${jobs.length} ${jobs.length === 1 ? "job" : "jobs"}`;

  const list = $("#jobList");
  if (!jobs.length) {
    list.innerHTML = `<div class="empty-state">No open roles match those filters.</div>`;
  } else {
    list.innerHTML = jobs.map(renderJobCard).join("");
  }

  const selectedJob = state.jobs.find((job) => job.id === state.selectedJobId);
  $("#jobDetail").innerHTML = selectedJob ? renderJobDetail(selectedJob) : renderNoJobDetail();
  $("#jobDetailPage").hidden = !state.jobDetailOpen || !selectedJob;
  $("#applicationPanel").hidden = !state.applicationOpen || !selectedJob;
  renderApplicationRequirements(selectedJob);
  prefillApplicationFromProfile();
}

function prefillApplicationFromProfile() {
  const form = $("#applicationForm");
  if (!form) return;
  const profile = state.applicantProfile;
  form.elements.full_name.value = profile ? applicantFullName() : "";
  form.elements.email.value = profile?.email || "";
  form.elements.phone.value = profile?.phone || "";
  form.elements.geographical_area.value = profile?.geographical_area || "";
  form.elements.resume_url.value = profile?.resume_path && !$("#resumeApplicationField").hidden
    ? `${applicantResumeBucket}/${profile.resume_path}`
    : "";
  form.elements.full_name.readOnly = !state.guestApplicationMode;
  form.elements.email.readOnly = !state.guestApplicationMode;
  form.elements.phone.readOnly = !state.guestApplicationMode;
  form.elements.geographical_area.readOnly = !state.guestApplicationMode;
  $("#guestApplicationResume").hidden = !state.guestApplicationMode;
  $("#updateApplicationResume").hidden = state.guestApplicationMode;
  $("#saveApplicationDraft").hidden = state.guestApplicationMode;
  $("#resumeApplicationField > span").textContent = state.guestApplicationMode ? "Upload your resume" : "Resume from your profile";
  $("#applicationResumeName").textContent = profile?.resume_path
    ? profile.resume_file_name || "Uploaded resume"
    : state.guestApplicationMode ? "PNG, JPEG, DOC, DOCX, or PDF; up to 10 MB." : "No resume uploaded yet. Add one to your profile before applying to a job that requires it.";
}

function renderJobCard(job) {
  const selected = state.jobDetailOpen && job.id === state.selectedJobId ? " is-selected" : "";
  return `
    <article class="job-row${selected}">
      <div class="job-row-main">
        <h3>${escapeHtml(job.title)}</h3>
        <p>${escapeHtml(job.location)}</p>
      </div>
      <span class="job-row-status">${escapeHtml(job.work_type || "Full Time")}</span>
      <div class="job-row-action">
        <button class="primary-action small" type="button" data-apply-job="${escapeHtml(job.id)}">Apply</button>
      </div>
    </article>
  `;
}

function renderJobDetail(job) {
  const keywords = parseKeywords(job.seo_keywords);
  const skills = job.skills?.length ? job.skills : keywords;
  const subdepartment = findSubdepartmentForJob(job)?.name || job.subdepartment || "";
  const description = job.job_description || job.summary;
  const requirementsMarkup = job.requirements
    ? renderTextBlock(job.requirements, "")
    : `<ul>${
        skills.length
          ? skills.map((skill) => `<li>${escapeHtml(skill)}</li>`).join("")
          : "<li>Relevant experience, attention to detail, and a collaborative working style.</li>"
      }</ul>`;
  const benefitsMarkup = job.benefits
    ? renderTextBlock(job.benefits, "")
    : `<p>Bright Harbor offers a supportive team environment, thoughtful onboarding, and role-specific benefits shared during screening.</p>`;
  return `
    <header>
      <p class="eyebrow">Full job description</p>
      <h2>${escapeHtml(job.title)}</h2>
      <div class="job-meta">
        <span>${escapeHtml(job.department)}</span>
        ${subdepartment ? `<span>${escapeHtml(subdepartment)}</span>` : ""}
        <span>${escapeHtml(job.location)}</span>
        <span>${escapeHtml(job.work_type)}</span>
      </div>
    </header>
    ${job.summary && job.summary !== description ? `<p class="summary">${escapeHtml(job.summary)}</p>` : ""}
    <section class="description-block">
      <h3>Job Description</h3>
      ${renderTextBlock(description, "Details will be shared during screening.")}
    </section>
    <section class="description-block">
      <h3>Requirements</h3>
      ${requirementsMarkup}
    </section>
    <section class="description-block">
      <h3>Benefits</h3>
      ${benefitsMarkup}
    </section>
    <dl>
      <div>
        <dt>Compensation</dt>
        <dd>${escapeHtml(job.salary_range || "Shared during screening")}</dd>
      </div>
      <div>
        <dt>Review time</dt>
        <dd>${escapeHtml(String(job.review_days || 5))} days</dd>
      </div>
      <div>
        <dt>Hiring manager</dt>
        <dd>${escapeHtml(job.hiring_manager || "People team")}</dd>
      </div>
      <div>
        <dt>Remote</dt>
        <dd>${job.remote ? "Remote-friendly" : "On-site or hybrid"}</dd>
      </div>
    </dl>
    <div class="tag-row">
      ${[...new Set([...skills, ...keywords])].map((keyword) => `<span class="tag">${escapeHtml(keyword)}</span>`).join("")}
    </div>
  `;
}

function renderNoJobDetail() {
  return `<div class="empty-state">Select a published role to view details.</div>`;
}

function renderApplicationRequirements(job) {
  if (!job) return;

  const note = $("#applicationRequirementsNote");
  const phoneField = $("#phoneApplicationField");
  const resumeField = $("#resumeApplicationField");
  const summaryField = $("#summaryApplicationField");
  const coverField = $("#coverLetterApplicationField");
  const questionField = $("#customQuestionApplicationField");
  if (!note || !phoneField || !resumeField || !summaryField || !coverField || !questionField) return;

  const phoneInput = $("input[name='phone']");
  const resumeInput = $("input[name='resume_url']");
  const summaryInput = $("textarea[name='candidate_summary_response']");
  const coverInput = $("textarea[name='cover_note']");
  const questionInput = $("textarea[name='custom_question_response']");
  const summaryRequirement = requirementForJob(job, "summary_requirement", "require_summary", "optional");
  const resumeRequirement = requirementForJob(job, "resume_requirement", "require_resume", "mandatory");
  const coverRequirement = requirementForJob(job, "cover_letter_requirement", "require_cover_letter", "optional");
  const phoneRequirement = requirementForJob(job, "phone_requirement", "require_phone", "mandatory");
  const questionRequirement = requirementForJob(job, "custom_question_requirement", "require_custom_question", "mandatory");

  note.textContent = job.application_summary || "Complete the requested fields below to apply.";
  phoneField.hidden = !isVisibleRequirement(phoneRequirement);
  resumeField.hidden = !isVisibleRequirement(resumeRequirement);
  summaryField.hidden = !isVisibleRequirement(summaryRequirement);
  coverField.hidden = !isVisibleRequirement(coverRequirement);
  phoneInput.required = isMandatoryRequirement(phoneRequirement);
  resumeInput.required = false;
  summaryInput.required = isMandatoryRequirement(summaryRequirement);
  coverInput.required = isMandatoryRequirement(coverRequirement);
  $("span", phoneField).textContent = `Phone ${isMandatoryRequirement(phoneRequirement) ? "" : "(optional)"}`.trim();
  $("span", resumeField).textContent = `Resume from your profile ${isMandatoryRequirement(resumeRequirement) ? "" : "(optional)"}`.trim();
  $("span", summaryField).textContent = `Candidate summary ${isMandatoryRequirement(summaryRequirement) ? "" : "(optional)"}`.trim();
  $("span", coverField).textContent = `Cover letter ${isMandatoryRequirement(coverRequirement) ? "" : "(optional)"}`.trim();
  if (!isVisibleRequirement(phoneRequirement)) phoneInput.value = "";
  if (!isVisibleRequirement(resumeRequirement)) resumeInput.value = "";
  if (!isVisibleRequirement(summaryRequirement)) summaryInput.value = "";
  if (!isVisibleRequirement(coverRequirement)) coverInput.value = "";

  const question = String(job.application_question || "").trim();
  questionField.hidden = !question || !isVisibleRequirement(questionRequirement);
  if (question && isVisibleRequirement(questionRequirement)) {
    $("#customQuestionLabel").textContent = question;
    questionInput.required = isMandatoryRequirement(questionRequirement);
  } else {
    questionInput.required = false;
    questionInput.value = "";
  }
}

function renderHrWorkspace() {
  renderHrSections();
  renderHrSubheader();
  renderProfileMenu();
  renderJobsToolbar();
  renderJobCreateTabs();
  renderSettingsSections();
  renderRoleCard();
  renderAuthPanel();
  syncRoleControls();
  populateJobDepartmentControls();
  renderJobDraftPreview();
  renderHomeDashboard();
  renderMetrics();
  renderReports();
  renderActivityPage();
  renderJobsTable();
  renderCandidatesTable();
  renderCandidateProfile();
  renderPipeline();
  renderEmployeeOnboarding();
  renderHrOnboarding();
  renderBoardSettingsForm();
  BHCPageBuilderApp.renderEditor();
  renderDepartmentSettings();
  renderPipelineSettingsForm();
  renderWorkflowSettings();
  renderCommunicationSettings();
  renderProfileForm();
  renderPermissions();
  syncRoleControls();
}

function renderHrSections() {
  $$(".hr-menu-button").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.hrSection === state.hrSection);
  });
  renderWorkspaceTabs();
  $("#hrHomeSection").hidden = state.hrSection !== "home";
  $("#hrJobsSection").hidden = state.hrSection !== "jobs";
  $("#hrCandidatesSection").hidden = state.hrSection !== "candidates";
  $("#hrReportsSection").hidden = state.hrSection !== "reports";
  $("#hrActivitySection").hidden = state.hrSection !== "activity";
  $("#hrOnboardingSection").hidden = state.hrSection !== "onboarding";
  $("#hrSettingsSection").hidden = state.hrSection !== "settings";
  $("#hrProfileSection").hidden = state.hrSection !== "profile";
}

function renderHrSubheader() {
  const eyebrow = $("#hrSubheaderEyebrow");
  const title = $("#hrSubheaderTitle");
  if (!eyebrow || !title) return;

  const labels = {
    home: ["Home", "Today in hiring"],
    jobs: ["Jobs", state.jobCreateOpen ? "Create a job" : "All Jobs"],
    candidates: ["Candidates", "All applicants"],
    reports: ["Reports", "Generate insights"],
    activity: ["Activity", "User activity"],
    onboarding: ["Onboarding", "Hired employee setup"],
    settings: ["Settings", "System configuration"],
    profile: ["Profile", "Edit my profile"]
  };
  const [sectionLabel, sectionTitle] = labels[state.hrSection] || labels.home;
  eyebrow.textContent = sectionLabel;
  title.textContent = sectionTitle;
}

function renderProfileMenu() {
  const avatar = $("#profileAvatar");
  const photoUrl = state.profile.avatar_url;
  if (photoUrl) {
    avatar.innerHTML = `<img src="${escapeHtml(photoUrl)}" alt="${escapeHtml(profileDisplayName())}">`;
  } else {
    avatar.textContent = profileInitials();
  }
}

function renderAuthPanel() {
  const signedIn = Boolean(state.session?.accessToken);
  $(".app-shell")?.classList.toggle("is-hr-session", signedIn);
  const sessionMarkup = signedIn
    ? `
      <span class="status-pill">Signed in</span>
      <strong>${escapeHtml(state.session.email || "HR user")}</strong>
    `
    : "";

  $("#authUsernameField").hidden = signedIn;
  $("#authPasswordField").hidden = signedIn;
  $("#authForm button[type='submit']").hidden = signedIn;
  $("#showRequestAccount").hidden = signedIn;
  $("#resetPasswordButton").hidden = signedIn;
  if (signedIn) {
    $("#requestAccountPanel").hidden = true;
    $("#showRequestAccount").textContent = "Request a Hiring Team Account";
  }
  $("#continueToWorkspace").hidden = !signedIn;
  $("#loginSessionPanel").hidden = !signedIn;
  $("#loginSessionPanel").innerHTML = sessionMarkup;
  $("#hrSessionPanel").innerHTML = signedIn
    ? sessionMarkup
    : `<p class="summary">Sign in from the Hiring Team page to open this workspace.</p>`;
}

function currentUserAssignmentTokens() {
  const email = state.profile.email || state.session?.email || "";
  const name = profileDisplayName();
  const localEmailName = email.includes("@") ? email.split("@")[0].replace(/[._-]+/g, " ") : "";
  return [name, email, localEmailName, ...name.split(/\s+/)]
    .map((value) => String(value || "").trim().toLowerCase())
    .filter((value) => value.length > 1 && value !== "hiring" && value !== "team");
}

function isJobAssignedToCurrentUser(job = {}) {
  const assignmentText = [job.hiring_manager, job.recruiter_name, job.review_lead, job.team_members]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  return currentUserAssignmentTokens().some((token) => assignmentText.includes(token));
}

function assignedJobsForCurrentUser() {
  return state.jobs
    .filter(isJobAssignedToCurrentUser)
    .sort((a, b) => a.title.localeCompare(b.title));
}

function homeTodoItems() {
  const newApplications = state.applications.filter((application) => application.status === "new").length;
  const interviewApplications = state.applications.filter((application) => application.status === "interview").length;
  const draftJobs = state.jobs.filter((job) => job.status === "draft").length;
  const failedCommunications = state.communications.filter((record) => record.delivery_status === "failed" || record.status === "failed").length;
  const queuedCommunications = state.communications.filter((record) => record.delivery_status === "queued" || record.status === "queued").length;
  return [
    {
      count: newApplications,
      label: "Review new applicants",
      note: `${newApplications} ${newApplications === 1 ? "candidate" : "candidates"} waiting for screening`,
      section: "candidates"
    },
    {
      count: interviewApplications,
      label: "Prepare interview follow-up",
      note: `${interviewApplications} ${interviewApplications === 1 ? "candidate" : "candidates"} in interview stage`,
      section: "candidates"
    },
    {
      count: draftJobs,
      label: "Finish draft jobs",
      note: `${draftJobs} ${draftJobs === 1 ? "draft" : "drafts"} not yet published`,
      section: "jobs"
    },
    {
      count: failedCommunications + queuedCommunications,
      label: "Check communications",
      note: `${failedCommunications} failed, ${queuedCommunications} queued`,
      section: "settings"
    }
  ];
}

function renderHomeDashboard() {
  const profileCard = $("#homeProfileCard");
  const assignedJobs = $("#homeAssignedJobs");
  const todoList = $("#homeTodoList");
  const activityList = $("#homeActivityList");
  if (!profileCard || !assignedJobs || !todoList || !activityList) return;

  const assigned = assignedJobsForCurrentUser();
  const activeAssigned = assigned.filter((job) => job.status === "published").length;
  const profileAvatar = state.profile.avatar_url
    ? `<img src="${escapeHtml(state.profile.avatar_url)}" alt="${escapeHtml(profileDisplayName())}">`
    : `<span>${escapeHtml(profileInitials())}</span>`;

  profileCard.innerHTML = `
    <div class="home-profile-top">
      <div class="home-profile-avatar">${profileAvatar}</div>
      <div>
        <p class="eyebrow">${escapeHtml(formatStatus(state.role))}</p>
        <h3>${escapeHtml(profileDisplayName())}</h3>
        <p>${escapeHtml(state.profile.title || state.profile.department || state.session?.email || "Hiring team member")}</p>
      </div>
    </div>
    <div class="home-profile-stats">
      <span><b>${assigned.length}</b> assigned jobs</span>
      <span><b>${activeAssigned}</b> published</span>
    </div>
    <button class="secondary-action small" type="button" data-home-section="jobs">View jobs</button>
  `;

  assignedJobs.innerHTML = assigned.length
    ? assigned
        .slice(0, 5)
        .map(
          (job) => `
            <article class="home-job-item">
              <div>
                <span class="home-job-title">${escapeHtml(job.title)}</span>
                <p>${escapeHtml(job.department)} · ${escapeHtml(job.location)}</p>
              </div>
              <span class="status-pill ${escapeHtml(job.status)}">${escapeHtml(formatStatus(job.status))}</span>
            </article>
          `
        )
        .join("")
    : `<div class="empty-state compact">No jobs are assigned to ${escapeHtml(profileDisplayName())} yet.</div>`;

  todoList.innerHTML = homeTodoItems()
    .map(
      (item) => `
        <button class="home-todo-item" type="button" data-home-section="${escapeHtml(item.section)}">
          <span>${escapeHtml(item.label)}</span>
          <small>${escapeHtml(item.note)}</small>
        </button>
      `
    )
    .join("");

  const recentActivity = state.activityEvents
    .slice()
    .sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0))
    .slice(0, 4);
  activityList.innerHTML = recentActivity.length
    ? recentActivity
        .map(
          (record) => `
            <article class="home-activity-item">
              <span>${escapeHtml(activityEventMessage(record))}</span>
              <small>${escapeHtml(record.actor_name)} · ${escapeHtml(formatDateTime(record.created_at))}</small>
            </article>
          `
        )
        .join("")
    : `<div class="empty-state compact">No activity yet.</div>`;
}

function renderActivityPage() {
  const filter = $("#activityUserFilter");
  const timeline = $("#activityTimeline");
  if (!filter || !timeline) return;

  const options = activityActorOptions();
  state.activityUserFilter = options.includes(state.activityUserFilter) ? state.activityUserFilter : "All";
  filter.innerHTML = options
    .map((actor) => `<option value="${escapeAttribute(actor)}">${escapeHtml(actor)}</option>`)
    .join("");
  filter.value = state.activityUserFilter;

  const events = state.activityEvents
    .filter((event) => state.activityUserFilter === "All" || event.actor_name === state.activityUserFilter)
    .slice()
    .sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));

  timeline.innerHTML = events.length
    ? events.map(renderActivityTimelineItem).join("")
    : `<div class="empty-state compact">No activity has been recorded for this user.</div>`;
}

function renderActivityTimelineItem(event) {
  const details = event.details || {};
  const previousStage = details.previous_stage ? pipelineLabel(details.previous_stage) : "";
  const newStage = details.new_stage ? pipelineLabel(details.new_stage) : "";
  return `
    <article class="activity-timeline-item">
      <div class="activity-timeline-dot" aria-hidden="true"></div>
      <div class="activity-timeline-content">
        <div class="activity-timeline-header">
          <div>
            <span>${escapeHtml(activityEventMessage(event))}</span>
            <small>${escapeHtml(event.actor_name)} · ${escapeHtml(event.actor_role)} · ${escapeHtml(formatDateTime(event.created_at))}</small>
          </div>
          ${newStage ? `<span class="status-pill">${escapeHtml(newStage)}</span>` : ""}
        </div>
        <div class="activity-detail-row">
          ${details.candidate_name ? `<span>${escapeHtml(details.candidate_name)}</span>` : ""}
          ${details.job_title ? `<span>${escapeHtml(details.job_title)}</span>` : ""}
          ${previousStage && newStage ? `<span>${escapeHtml(previousStage)} to ${escapeHtml(newStage)}</span>` : ""}
        </div>
      </div>
    </article>
  `;
}

function syncRoleControls() {
  const canManageJobs = state.role === "recruiter" || state.role === "admin";
  const canManageBoard = state.role === "admin";
  const canManageDepartments = Boolean(roleProfiles[state.role]);
  const canManageCommunications = state.role === "admin";
  const canSendCandidateEmail = state.role === "recruiter" || state.role === "admin";
  $("#showJobCreate").disabled = !canManageJobs;
  $$("#jobForm input, #jobForm select, #jobForm textarea, #jobForm button").forEach((control) => {
    control.disabled = !canManageJobs;
  });
  $$("#boardSettingsForm input, #boardSettingsForm textarea, #boardSettingsForm button").forEach((control) => {
    control.disabled = !canManageBoard;
  });
  $$("#departmentForm input, #departmentForm select, #departmentForm button, #departmentMoveForm input, #departmentMoveForm select, #departmentMoveForm button").forEach((control) => {
    control.disabled = !canManageDepartments;
  });
  $$("#departmentTree input, #departmentTree select, #departmentTree button").forEach((control) => {
    control.disabled = !canManageDepartments;
  });
  $$("#pipelineSettingsForm input, #pipelineSettingsForm button").forEach((control) => {
    control.disabled = !canManageBoard;
  });
  $$("#workflowSettingsForm input, #workflowSettingsForm select, #workflowSettingsForm button, #workflowDepartmentForm input, #workflowDepartmentForm select, #workflowDepartmentForm button").forEach((control) => {
    control.disabled = !canManageBoard;
  });
  $$("#communicationTemplateForm input, #communicationTemplateForm select, #communicationTemplateForm textarea, #communicationTemplateForm button, #automationRuleForm input, #automationRuleForm select, #automationRuleForm button").forEach((control) => {
    control.disabled = !canManageCommunications;
  });
  $$("#manualCommunicationForm input, #manualCommunicationForm select, #manualCommunicationForm textarea, #manualCommunicationForm button").forEach((control) => {
    control.disabled = !canSendCandidateEmail;
  });
  $("#adminPanel").hidden = state.role !== "admin";
  $("#pageBuilderPanel").hidden = !BHCPageBuilderApp.canEdit();
}

function signOutHrUser() {
  saveSession(null);
  state.superAdminVerifiedFor = "";
  state.boardLayoutPreview = false;
  state.hrSection = "home";
  $("#profileDropdown").hidden = true;
  $("#profileMenuButton").setAttribute("aria-expanded", "false");
  setConnection(false, "Demo data");
  renderHrWorkspace();
  showView("login");
}

function renderJobsToolbar() {
  const search = $("#hrJobSearch");
  const createPanel = $("#jobCreatePanel");
  const tableWrap = $("#jobsTableWrap");
  const createButton = $("#showJobCreate");
  const toolbar = $("#jobsToolbar");
  const filterBar = $("#jobsFilterBar");
  const searchField = search?.closest(".job-search-field");
  if (search && document.activeElement !== search) search.value = state.hrJobQuery;
  renderHrJobFilters();
  createPanel.hidden = !state.jobCreateOpen;
  tableWrap.hidden = state.jobCreateOpen;
  if (toolbar) toolbar.hidden = state.jobCreateOpen;
  if (filterBar) filterBar.hidden = state.jobCreateOpen;
  if (searchField) searchField.hidden = state.jobCreateOpen;
  createButton.hidden = state.jobCreateOpen;
  createButton.setAttribute("aria-expanded", String(state.jobCreateOpen));
}

function fillHrFilterSelect(select, options, selected, labelFor = (value) => value) {
  if (!select) return "All";
  const cleanOptions = ["All", ...new Set(options.filter(Boolean).filter((option) => option !== "All"))];
  select.innerHTML = cleanOptions
    .map((option) => `<option value="${escapeHtml(option)}">${escapeHtml(option === "All" ? "All" : labelFor(option))}</option>`)
    .join("");
  select.value = cleanOptions.includes(selected) ? selected : "All";
  return select.value;
}

function renderHrJobFilters() {
  const statusOptions = ["All", ...jobStatusOptions];
  const departmentOptions = uniqueOptions("department", state.jobs);
  const workTypeOptions = uniqueOptions("work_type", state.jobs);
  state.hrJobFilters.status = fillHrFilterSelect(
    $("#hrJobStatusFilter"),
    statusOptions,
    state.hrJobFilters.status,
    formatStatus
  );
  state.hrJobFilters.department = fillHrFilterSelect(
    $("#hrJobDepartmentFilter"),
    departmentOptions,
    state.hrJobFilters.department
  );
  state.hrJobFilters.workType = fillHrFilterSelect(
    $("#hrJobWorkTypeFilter"),
    workTypeOptions,
    state.hrJobFilters.workType
  );
}

function renderJobCreateTabs() {
  $$("[data-job-create-tab]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.jobCreateTab === state.jobCreateTab);
  });
  $$("[data-job-create-panel]").forEach((panel) => {
    panel.hidden = panel.dataset.jobCreatePanel !== state.jobCreateTab;
  });
  renderJobWorkflowPreview();
}

function renderSettingsSections() {
  const availableSections = $$("[data-settings-panel]").map((panel) => panel.dataset.settingsPanel);
  if (!availableSections.includes(state.settingsSection)) state.settingsSection = "workflows";
  $$("[data-settings-section]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.settingsSection === state.settingsSection);
  });
  $$("[data-settings-panel]").forEach((panel) => {
    panel.hidden = panel.dataset.settingsPanel !== state.settingsSection;
  });
}

function currentJobDraft() {
  const form = $("#jobForm");
  if (!form) {
    return {
      title: "Untitled job",
      department: "Department pending",
      subdepartment: "",
      location: "Location pending",
      work_type: "Full Time",
      status: "draft",
      hiring_manager: "Hiring manager pending",
      recruiter_name: "",
      review_lead: "",
      team_members: "",
      workflow_id: defaultWorkflow().id,
      application_summary: "",
      summary_requirement: "optional",
      resume_requirement: "mandatory",
      cover_letter_requirement: "optional",
      phone_requirement: "mandatory",
      custom_question_requirement: "mandatory",
      require_resume: true,
      require_cover_letter: false,
      require_phone: true,
      application_question: "",
      salary_min: null,
      salary_max: null,
      salary_range: "Shared during screening",
      job_description: "",
      requirements: "",
      benefits: "",
      seo_title: "",
      seo_description: "",
      seo_keywords: []
    };
  }

  const data = Object.fromEntries(new FormData(form));
  const department = getDepartmentById(data.department_id);
  const subdepartment = getDepartmentById(data.subdepartment_id);
  const workflow = workflowById(data.workflow_id) || defaultWorkflow(data.department_id);
  const [salaryMin, salaryMax] = normalizeSalaryValues(numberOrNull(data.salary_min), numberOrNull(data.salary_max));
  const jobDescription = String(data.job_description || "").trim();

  return {
    title: String(data.title || "").trim() || "Untitled job",
    department: department?.name || "Department pending",
    subdepartment: subdepartment?.name || "",
    location: String(data.location || "").trim() || "Location pending",
    work_type: data.work_type || "Full Time",
    status: normalizeJobStatus(data.status),
    hiring_manager: String(data.hiring_manager || "").trim() || "Hiring manager pending",
    recruiter_name: String(data.recruiter_name || "").trim(),
    review_lead: String(data.review_lead || "").trim(),
    team_members: String(data.team_members || "").trim(),
    workflow_id: workflow.id,
    workflow_name: workflow.name,
    application_summary: String(data.application_summary || "").trim(),
    summary_requirement: normalizeRequirement(data.summary_requirement, "optional"),
    resume_requirement: normalizeRequirement(data.resume_requirement, "mandatory"),
    cover_letter_requirement: normalizeRequirement(data.cover_letter_requirement, "optional"),
    phone_requirement: normalizeRequirement(data.phone_requirement, "mandatory"),
    custom_question_requirement: normalizeRequirement(data.custom_question_requirement, "mandatory"),
    require_resume: isMandatoryRequirement(data.resume_requirement),
    require_cover_letter: isMandatoryRequirement(data.cover_letter_requirement),
    require_phone: isMandatoryRequirement(data.phone_requirement),
    application_question: String(data.application_question || "").trim(),
    salary_min: salaryMin,
    salary_max: salaryMax,
    salary_range: buildSalaryRange(salaryMin, salaryMax),
    summary: summarizeText(jobDescription),
    job_description: jobDescription,
    requirements: String(data.requirements || "").trim(),
    benefits: String(data.benefits || "").trim(),
    seo_title: String(data.seo_title || "").trim(),
    seo_description: String(data.seo_description || "").trim(),
    seo_keywords: parseKeywords(data.seo_keywords)
  };
}

function renderJobDraftPreview() {
  const preview = $("#jobDraftPreview");
  if (!preview) return;

  const draft = currentJobDraft();
  const keywordMarkup = draft.seo_keywords.length
    ? draft.seo_keywords.map((keyword) => `<span class="tag">${escapeHtml(keyword)}</span>`).join("")
    : `<span class="tag">Add SEO keywords</span>`;

  preview.innerHTML = `
    <div class="job-preview-content">
      <h3>${escapeHtml(draft.title)}</h3>
      <div class="job-meta">
        <span>${escapeHtml(draft.department)}</span>
        ${draft.subdepartment ? `<span>${escapeHtml(draft.subdepartment)}</span>` : ""}
        <span>${escapeHtml(draft.location)}</span>
        <span>${escapeHtml(draft.work_type)}</span>
      </div>
      <dl>
        <div>
          <dt>Status</dt>
          <dd>${escapeHtml(formatStatus(draft.status))}</dd>
        </div>
        <div>
          <dt>Salary range</dt>
          <dd>${escapeHtml(draft.salary_range)}</dd>
        </div>
        <div>
          <dt>Hiring manager</dt>
          <dd>${escapeHtml(draft.hiring_manager)}</dd>
        </div>
        <div>
          <dt>Workflow</dt>
          <dd>${escapeHtml(draft.workflow_name || workflowForJob(draft).name)}</dd>
        </div>
      </dl>
      <section class="description-block">
        <h4>Job Description</h4>
        ${renderTextBlock(draft.job_description, "Start writing the job description.")}
      </section>
      <section class="description-block">
        <h4>Requirements</h4>
        ${renderTextBlock(draft.requirements, "Add required experience, credentials, and skills.")}
      </section>
      <section class="description-block">
        <h4>Benefits</h4>
        ${renderTextBlock(draft.benefits, "Add benefits and employment details.")}
      </section>
      <section class="description-block">
        <h4>SEO keywords</h4>
        <div class="tag-row">${keywordMarkup}</div>
      </section>
      <section class="description-block">
        <h4>Application</h4>
        ${renderTextBlock(draft.application_summary, "Application requirements will appear here.")}
        <div class="tag-row">
          <span class="tag">Summary: ${escapeHtml(requirementLabel(draft.summary_requirement))}</span>
          <span class="tag">Resume: ${escapeHtml(requirementLabel(draft.resume_requirement))}</span>
          <span class="tag">Cover letter: ${escapeHtml(requirementLabel(draft.cover_letter_requirement))}</span>
          <span class="tag">Phone: ${escapeHtml(requirementLabel(draft.phone_requirement))}</span>
          <span class="tag">Custom question: ${escapeHtml(requirementLabel(draft.custom_question_requirement))}</span>
        </div>
      </section>
      <section class="description-block">
        <h4>Team Members</h4>
        <p>${escapeHtml(draft.recruiter_name || "Primary recruiter pending")}</p>
        ${draft.team_members ? renderTextBlock(draft.team_members, "") : `<p class="summary">Additional review team members can be assigned.</p>`}
        ${draft.review_lead ? `<p>${escapeHtml(draft.review_lead)}</p>` : ""}
      </section>
      <section class="description-block">
        <h4>Workflow</h4>
        <div class="pipeline-chip-row">
          ${workflowEntries(workflowById(draft.workflow_id) || defaultWorkflow())
            .map(([stage, label]) => `<span class="pipeline-chip">${escapeHtml(label)}</span>`)
            .join("")}
        </div>
      </section>
    </div>
  `;
}

function openJobPreview() {
  renderJobDraftPreview();
  $("#jobPreviewPanel").hidden = false;
  $("#closeJobPreview").focus();
}

function closeJobPreview() {
  $("#jobPreviewPanel").hidden = true;
  $("#showJobPreview").focus();
}

function renderRoleCard() {
  const profile = roleProfiles[state.role];
  const card = $("#roleCard");
  if (!card || !profile) return;
  $("#roleCard").innerHTML = `
    <h3>${escapeHtml(profile.label)} access</h3>
    <p>${escapeHtml(profile.summary)}</p>
    <ul class="role-list">
      ${profile.capabilities.map((capability) => `<li>${escapeHtml(capability)}</li>`).join("")}
    </ul>
  `;
}

function renderMetrics() {
  const labels = pipelineLabels();
  const openJobs = state.jobs.filter((job) => job.status === "published").length;
  const draftJobs = state.jobs.filter((job) => job.status === "draft").length;
  const activeApplicants = state.applications.filter((application) => application.status !== "archived").length;
  const interviews = state.applications.filter((application) => application.status === "interview").length;
  const metrics = [
    ["Open jobs", openJobs, `${draftJobs} drafts waiting`],
    ["Applicants", activeApplicants, "Across active pipelines"],
    ["Interviews", interviews, "Ready for manager review"],
    [`${labels.offer} stage`, state.applications.filter((application) => application.status === "offer").length, "Final decisions"],
    [`${labels.hired} stage`, state.applications.filter((application) => application.status === "hired").length, "Onboarding ready"]
  ];

  $("#metricGrid").innerHTML = metrics
    .map(
      ([label, value, note]) => `
        <article class="metric-card">
          <strong>${escapeHtml(String(value))}</strong>
          <span>${escapeHtml(label)}</span>
          <b>${escapeHtml(note)}</b>
        </article>
      `
    )
    .join("");
}

function selectedReportDate() {
  return state.reportDateMode === "specific" ? state.reportDate || todayIsoDate() : todayIsoDate();
}

function renderReports() {
  const typeSelect = $("#reportType");
  const dateModeSelect = $("#reportDateMode");
  const dateInput = $("#reportDate");
  const output = $("#reportOutput");
  if (!typeSelect || !dateModeSelect || !dateInput || !output) return;

  typeSelect.innerHTML = reportTypes
    .map((report) => `<option value="${escapeAttribute(report.id)}">${escapeHtml(report.label)}</option>`)
    .join("");
  typeSelect.value = reportTypes.some((report) => report.id === state.reportType) ? state.reportType : reportTypes[0].id;
  dateModeSelect.value = state.reportDateMode;
  dateInput.value = state.reportDate || todayIsoDate();
  dateInput.disabled = state.reportDateMode !== "specific";
  output.innerHTML = renderReportOutput(state.reportType, selectedReportDate());
}

function reportTable(headers, rows, emptyMessage = "No results match this date.") {
  if (!rows.length) return `<div class="empty-state compact">${escapeHtml(emptyMessage)}</div>`;
  return `
    <div class="table-wrap report-table-wrap">
      <table>
        <thead>
          <tr>${headers.map((header) => `<th scope="col">${escapeHtml(header)}</th>`).join("")}</tr>
        </thead>
        <tbody>
          ${rows
            .map(
              (row) => `
                <tr>
                  ${row.map((cell) => `<td>${cell}</td>`).join("")}
                </tr>
              `
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;
}

function reportShell(title, date, summary, table) {
  return `
    <article class="report-results-card">
      <div class="report-results-header">
        <div>
          <span class="eyebrow">${escapeHtml(date)}</span>
          <h3>${escapeHtml(title)}</h3>
        </div>
        <span>${escapeHtml(summary)}</span>
      </div>
      ${table}
    </article>
  `;
}

function renderReportOutput(type, reportDate) {
  if (type === "time_to_fill") return renderTimeToFillReport(reportDate);
  if (type === "stage_progression") return renderStageProgressionReport(reportDate);
  if (type === "job_sourcing") return renderJobSourcingReport(reportDate);
  if (type === "activity") return renderActivityReport(reportDate);
  return renderTimeToHireReport(reportDate);
}

function renderTimeToHireReport(reportDate) {
  const rows = state.applications
    .map((application) => {
      const hiredAt = stageEnteredAt(application, "hired", reportDate);
      if (!hiredAt || !isOnOrBefore(application.applied_at, reportDate)) return null;
      const job = jobById(application.job_id) || {};
      const days = daysBetween(application.applied_at, hiredAt);
      return { application, job, hiredAt, days };
    })
    .filter(Boolean)
    .sort((a, b) => a.days - b.days);
  const avg = average(rows.map((row) => row.days));
  return reportShell(
    "Time to hire",
    reportDate,
    `Average ${formatDays(avg)}`,
    reportTable(
      ["Candidate", "Job", "Recruiter", "Hired date", "Time to hire"],
      rows.map((row) => [
        escapeHtml(row.application.full_name),
        escapeHtml(row.job.title || "General application"),
        escapeHtml(row.application.recruiter || row.job.recruiter_name || "Unassigned"),
        escapeHtml(dateOnly(row.hiredAt)),
        escapeHtml(formatDays(row.days))
      ]),
      "No hired candidates are available for this date."
    )
  );
}

function renderTimeToFillReport(reportDate) {
  const rows = state.jobs
    .filter((job) => isOnOrBefore(job.posted_at, reportDate))
    .map((job) => {
      const hires = state.applications
        .filter((application) => application.job_id === job.id)
        .map((application) => ({ application, hiredAt: stageEnteredAt(application, "hired", reportDate) }))
        .filter((item) => item.hiredAt)
        .sort((a, b) => new Date(a.hiredAt) - new Date(b.hiredAt));
      const firstHire = hires[0];
      const fillDate = firstHire?.hiredAt || "";
      const days = daysBetween(job.posted_at, fillDate || reportDate);
      return { job, fillDate, days, hireCount: hires.length };
    })
    .sort((a, b) => a.job.title.localeCompare(b.job.title));
  const filledRows = rows.filter((row) => row.fillDate);
  const avg = average(filledRows.map((row) => row.days));
  return reportShell(
    "Time to fill",
    reportDate,
    filledRows.length ? `Filled average ${formatDays(avg)}` : "No filled jobs yet",
    reportTable(
      ["Job", "Department", "Posted", "Fill date", "Time to fill"],
      rows.map((row) => [
        escapeHtml(row.job.title),
        escapeHtml(row.job.department || "General"),
        escapeHtml(dateOnly(row.job.posted_at)),
        escapeHtml(row.fillDate ? dateOnly(row.fillDate) : "Not filled"),
        escapeHtml(formatDays(row.days))
      ]),
      "No jobs were open by this date."
    )
  );
}

function renderStageProgressionReport(reportDate) {
  const rows = pipelineStages
    .slice(1)
    .map((stage) => {
      const durations = state.applications
        .map((application) => {
          const history = applicationStageHistory(application).filter((entry) => isOnOrBefore(entry.entered_at, reportDate));
          const stageIndex = history.findIndex((entry) => entry.stage === stage);
          if (stageIndex <= 0) return null;
          return daysBetween(history[stageIndex - 1].entered_at, history[stageIndex].entered_at);
        })
        .filter((value) => Number.isFinite(value));
      return {
        stage,
        count: durations.length,
        avg: average(durations),
        min: durations.length ? Math.min(...durations) : null,
        max: durations.length ? Math.max(...durations) : null
      };
    })
    .filter((row) => row.count);
  const avg = average(rows.map((row) => row.avg).filter((value) => Number.isFinite(value)));
  return reportShell(
    "Stage progression",
    reportDate,
    `Overall average ${formatDays(avg)}`,
    reportTable(
      ["Stage", "Candidates", "Average time", "Fastest", "Slowest"],
      rows.map((row) => [
        escapeHtml(pipelineLabel(row.stage)),
        escapeHtml(String(row.count)),
        escapeHtml(formatDays(row.avg)),
        escapeHtml(formatDays(row.min)),
        escapeHtml(formatDays(row.max))
      ]),
      "No stage movement is available for this date."
    )
  );
}

function renderJobSourcingReport(reportDate) {
  const applications = state.applications.filter((application) => isOnOrBefore(application.applied_at, reportDate));
  const grouped = applications.reduce((map, application) => {
    const source = application.source || "Career site";
    const current = map.get(source) || { source, count: 0, jobs: new Set() };
    current.count += 1;
    if (application.job_id) current.jobs.add(application.job_id);
    map.set(source, current);
    return map;
  }, new Map());
  const rows = [...grouped.values()].sort((a, b) => b.count - a.count);
  const total = applications.length || 1;
  return reportShell(
    "Job sourcing",
    reportDate,
    `${applications.length} total applicants`,
    reportTable(
      ["Source", "Applicants", "Share", "Jobs"],
      rows.map((row) => [
        escapeHtml(row.source),
        escapeHtml(String(row.count)),
        escapeHtml(`${Math.round((row.count / total) * 100)}%`),
        escapeHtml(String(row.jobs.size))
      ]),
      "No applicants are available for this date."
    )
  );
}

function renderActivityReport(reportDate) {
  const events = state.activityEvents
    .filter((event) => isSameReportDate(event.created_at, reportDate))
    .sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));
  return reportShell(
    "Activity report",
    reportDate,
    `${events.length} activity ${events.length === 1 ? "event" : "events"}`,
    reportTable(
      ["Time", "User", "Activity", "Candidate", "Job"],
      events.map((event) => [
        escapeHtml(formatDateTime(event.created_at)),
        escapeHtml(event.actor_name),
        escapeHtml(activityEventMessage(event)),
        escapeHtml(event.details?.candidate_name || ""),
        escapeHtml(event.details?.job_title || jobById(event.job_id)?.title || "")
      ]),
      "No activity was recorded on this date."
    )
  );
}

function renderJobsTable() {
  const query = state.hrJobQuery.trim().toLowerCase();
  const jobs = state.jobs
    .slice()
    .filter((job) => {
      const matchesJobStatus =
        state.hrJobFilters.status === "All" || normalizeJobStatus(job.status) === state.hrJobFilters.status;
      const matchesDepartment =
        state.hrJobFilters.department === "All" || job.department === state.hrJobFilters.department;
      const matchesWorkType =
        state.hrJobFilters.workType === "All" || job.work_type === state.hrJobFilters.workType;
      if (!matchesJobStatus || !matchesDepartment || !matchesWorkType) return false;
      if (!query) return true;
      return [
        job.title,
        job.department,
        job.subdepartment,
        job.location,
        job.work_type,
        formatStatus(job.status),
        job.hiring_manager
      ]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(query));
    })
    .sort((a, b) => a.title.localeCompare(b.title));

  if (!jobs.length) {
    $("#jobsTable").innerHTML = `
      <tr>
        <td colspan="3">
          <div class="empty-state compact">No jobs match these filters.</div>
        </td>
      </tr>
    `;
    return;
  }

  $("#jobsTable").innerHTML = jobs
    .map((job) => {
      const applications = state.applications.filter((application) => application.job_id === job.id);
      const workflow = workflowForJob(job);
      const pipelineMarkup = workflowEntries(workflow)
        .map(([stage, label]) => {
          const count = applications.filter((application) => application.status === stage).length;
          return `<span class="pipeline-chip">${escapeHtml(label)} <b>${count}</b></span>`;
        })
        .join("");
      return `
        <tr class="hr-job-row">
          <td>
            <span class="hr-job-title">${escapeHtml(job.title)}</span>
            <div class="table-meta">
              <span>${escapeHtml(job.department)}</span>
              ${job.subdepartment ? `<span>${escapeHtml(job.subdepartment)}</span>` : ""}
              <span>${escapeHtml(job.location)}</span>
              <span>${escapeHtml(workflow.name)}</span>
            </div>
          </td>
          <td class="pipeline-cell"><div class="pipeline-chip-row">${pipelineMarkup}</div></td>
          <td class="status-cell"><span class="status-pill job-status-pill ${escapeHtml(job.status)}">${escapeHtml(formatStatus(job.status))}</span></td>
        </tr>
      `;
    })
    .join("");
}

function renderCandidatesTable() {
  const candidates = state.applications
    .slice()
    .sort((a, b) => a.full_name.localeCompare(b.full_name));

  if (!candidates.length) {
    $("#candidatesTable").innerHTML = `
      <tr>
        <td colspan="6">
          <div class="empty-state compact">No candidates have applied yet.</div>
        </td>
      </tr>
    `;
    return;
  }

  $("#candidatesTable").innerHTML = candidates
    .map((application) => {
      const job = state.jobs.find((item) => item.id === application.job_id);
      const selected = state.selectedCandidateId === application.id ? " is-selected" : "";
      return `
        <tr class="${selected}">
          <td>
            <strong>${escapeHtml(application.full_name)}</strong>
            <div class="table-meta">
              <span>${escapeHtml(application.email)}</span>
            </div>
          </td>
          <td>${escapeHtml(job?.title || "General application")}</td>
          <td><span class="stage-pill">${escapeHtml(workflowLabelForApplication(application))}</span></td>
          <td>${escapeHtml(application.source || "Career site")}</td>
          <td>${escapeHtml(application.applied_at || "Not recorded")}</td>
          <td>
            <button class="table-action" type="button" data-view-candidate="${escapeHtml(application.id)}">
              View profile
            </button>
          </td>
        </tr>
      `;
    })
    .join("");
}

function renderCandidateProfile() {
  const panel = $("#candidateProfilePanel");
  if (!panel) return;

  const application = applicationById(state.selectedCandidateId);
  if (!application) {
    panel.hidden = true;
    return;
  }

  const job = jobById(application.job_id);
  panel.hidden = false;
  $("#candidateProfileName").textContent = application.full_name;
  $("#candidateProfileMeta").textContent = `${job?.title || "General application"} · ${workflowLabelForApplication(application)}`;
  $$("#candidateProfilePanel [data-candidate-tab]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.candidateTab === state.candidateProfileTab);
  });

  $("#candidateProfileBody").innerHTML =
    state.candidateProfileTab === "communications"
      ? renderCandidateCommunications(application)
      : renderCandidateOverview(application, job);
}

function renderCandidateOverview(application, job) {
  const resumePath = String(application.resume_url || "");
  const resumeMarkup = [applicantResumeBucket, "guest-application-resumes"].some((bucket) => resumePath.startsWith(`${bucket}/`))
    ? `<button class="text-link" type="button" data-download-resume="${escapeAttribute(resumePath)}">Download resume</button>`
    : /^https:\/\//i.test(resumePath)
      ? `<a class="text-link" href="${escapeAttribute(resumePath)}" target="_blank" rel="noopener noreferrer">Open resume</a>`
      : `<p>No resume recorded</p>`;
  return `
    <div class="candidate-overview-grid">
      <article class="candidate-detail-card">
        <span>Candidate</span>
        <strong>${escapeHtml(application.full_name)}</strong>
        <p>${escapeHtml(application.email || "No email recorded")}</p>
      </article>
      <article class="candidate-detail-card">
        <span>Role</span>
        <strong>${escapeHtml(job?.title || "General application")}</strong>
        <p>${escapeHtml(job?.department || "Department pending")}</p>
      </article>
      <article class="candidate-detail-card">
        <span>Pipeline</span>
        <strong>${escapeHtml(workflowLabelForApplication(application))}</strong>
        <p>${escapeHtml(application.source || "Career site")}</p>
      </article>
      <article class="candidate-detail-card">
        <span>Applied</span>
        <strong>${escapeHtml(application.applied_at || "Not recorded")}</strong>
        <p>${escapeHtml(application.recruiter || "Unassigned")}</p>
      </article>
      <article class="candidate-detail-card">
        <span>General area</span>
        <strong>${escapeHtml(application.geographical_area || "Not recorded")}</strong>
      </article>
      <article class="candidate-detail-card">
        <span>Resume</span>
        <strong>${escapeHtml(application.resume_file_name || (resumePath ? "Uploaded resume" : "Not recorded"))}</strong>
        ${resumeMarkup}
      </article>
    </div>
  `;
}

async function downloadApplicantResumeForHr(application) {
  const resumeUrl = String(application?.resume_url || "");
  const bucket = [applicantResumeBucket, "guest-application-resumes"].find((name) => resumeUrl.startsWith(`${name}/`));
  if (!state.session?.accessToken || !bucket) return;
  const prefix = `${bucket}/`;
  const path = resumeUrl.slice(prefix.length);
  const response = await fetch(storageObjectUrl(bucket, path), {
    headers: {
      apikey: env.supabaseAnonKey,
      Authorization: `Bearer ${state.session.accessToken}`
    }
  });
  if (!response.ok) throw new Error("Resume could not be downloaded.");
  const objectUrl = URL.createObjectURL(await response.blob());
  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = application.resume_file_name || "resume";
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 30000);
}

function documentTypeById(typeId) {
  return onboardingDocumentTypes.find((type) => type.id === typeId) || null;
}

function hiredApplications() {
  return state.applications
    .filter((application) => application.status === "hired")
    .sort((a, b) => a.full_name.localeCompare(b.full_name));
}

function selectedOnboardingApplication() {
  const hires = hiredApplications();
  if (!hires.length) {
    state.selectedOnboardingApplicationId = "";
    return null;
  }
  const selected = hires.find((application) => application.id === state.selectedOnboardingApplicationId) || hires[0];
  state.selectedOnboardingApplicationId = selected.id;
  return selected;
}

function onboardingDocumentsForApplication(applicationId) {
  return state.onboardingDocuments
    .filter((document) => document.application_id === applicationId)
    .sort((a, b) => new Date(b.uploaded_at || 0) - new Date(a.uploaded_at || 0));
}

function completedOnboardingTypeIds(applicationId) {
  return new Set(
    onboardingDocumentsForApplication(applicationId).flatMap((document) => document.matched_type_ids || [])
  );
}

function onboardingCompletion(applicationId) {
  const completed = completedOnboardingTypeIds(applicationId);
  return {
    completed: completed.size,
    total: onboardingDocumentTypes.length,
    missing: onboardingDocumentTypes.length - completed.size
  };
}

function onboardingDocumentLabel(document) {
  const labels = (document.matched_type_ids || [])
    .map((typeId) => documentTypeById(typeId)?.label)
    .filter(Boolean);
  return labels.length ? labels.join(", ") : "Needs HR review";
}

function renderOnboardingChecklist(applicationId) {
  const completed = completedOnboardingTypeIds(applicationId);
  return onboardingDocumentTypes
    .map((type) => {
      const isComplete = completed.has(type.id);
      return `
        <article class="onboarding-check-item${isComplete ? " is-complete" : ""}">
          <span class="check-indicator">${isComplete ? "✓" : ""}</span>
          <div>
            <strong>${escapeHtml(type.label)}</strong>
            <p>${isComplete ? "Included in uploaded documents." : "Needed before HR can complete onboarding."}</p>
          </div>
        </article>
      `;
    })
    .join("");
}

function applicationDemographics(application, job) {
  return [
    ["Name", application.full_name || "Not recorded"],
    ["Phone", application.phone || "Not recorded"],
    ["Email", application.email || "Not recorded"],
    ["General area", application.geographical_area || "Not recorded"],
    ["Role", job?.title || "General application"],
    ["Department", job?.department || "Department pending"],
    ["Resume", application.resume_file_name || application.resume_url || "Not recorded"]
  ];
}

function renderOnboardingDemographics(application) {
  const job = jobById(application.job_id);
  return `
    <div class="onboarding-demographic-grid">
      ${applicationDemographics(application, job)
        .map(
          ([label, value]) => `
            <article>
              <span>${escapeHtml(label)}</span>
              <strong>${escapeHtml(value)}</strong>
            </article>
          `
        )
        .join("")}
    </div>
  `;
}

function renderEmployeeOnboarding() {
  const select = $("#onboardingEmployeeSelect");
  if (!select) return;

  const hires = hiredApplications();
  const welcome = $("#employeeOnboardingWelcome");
  const demographics = $("#employeeOnboardingDemographics");
  const checklist = $("#employeeOnboardingChecklist");
  const scanResults = $("#onboardingScanResults");

  if (!hires.length) {
    select.innerHTML = `<option value="">No hired employees yet</option>`;
    select.disabled = true;
    welcome.textContent = "Onboarding opens after a candidate is moved to the Hired stage.";
    demographics.innerHTML = `<div class="empty-state compact">No hired employee is ready for onboarding yet.</div>`;
    checklist.innerHTML = "";
    scanResults.innerHTML = "";
    return;
  }

  const selected = selectedOnboardingApplication();
  select.disabled = false;
  select.innerHTML = hires
    .map((application) => `<option value="${escapeAttribute(application.id)}">${escapeHtml(application.full_name)}</option>`)
    .join("");
  select.value = selected.id;
  const firstName = candidateNameParts(selected.full_name).first;
  welcome.textContent = `Welcome, ${firstName}. We are excited to help you get ready for your first day.`;
  demographics.innerHTML = renderOnboardingDemographics(selected);
  checklist.innerHTML = renderOnboardingChecklist(selected.id);
  scanResults.innerHTML = renderOnboardingScanResults(selected.id);
}

function renderOnboardingScanResults(applicationId) {
  const documents = onboardingDocumentsForApplication(applicationId);
  if (!documents.length) {
    return `<div class="empty-state compact">No onboarding documents have been uploaded yet.</div>`;
  }

  return `
    <div class="scan-result-list">
      ${documents
        .map(
          (document) => `
            <article class="scan-result-card">
              <div>
                <strong>${escapeHtml(document.file_name)}</strong>
                <p>${escapeHtml(document.scan_notes || "Uploaded for HR review.")}</p>
              </div>
              <span class="status-pill">${escapeHtml(onboardingDocumentLabel(document))}</span>
            </article>
          `
        )
        .join("")}
    </div>
  `;
}

function onboardingDepartmentOptions(selectedDepartmentId = "") {
  const departments = parentDepartments();
  return [
    `<option value="">Select department</option>`,
    ...departments.map(
      (department) =>
        `<option value="${escapeAttribute(department.id)}"${department.id === selectedDepartmentId ? " selected" : ""}>${escapeHtml(department.name)}</option>`
    )
  ].join("");
}

function onboardingHierarchy(application = {}) {
  return {
    employee_id: application.onboarding?.employee_id || "",
    department_id: application.onboarding?.department_id || jobById(application.job_id)?.department_id || "",
    manager_name: application.onboarding?.manager_name || "",
    reports_to: application.onboarding?.reports_to || "",
    start_date: application.onboarding?.start_date || "",
    work_location: application.onboarding?.work_location || jobById(application.job_id)?.location || "",
    employment_type: application.onboarding?.employment_type || jobById(application.job_id)?.work_type || "Full Time"
  };
}

function renderHrOnboarding() {
  const metricGrid = $("#onboardingMetricGrid");
  if (!metricGrid) return;

  const hires = hiredApplications();
  const selected = selectedOnboardingApplication();
  const completedCount = hires.filter((application) => onboardingCompletion(application.id).missing === 0).length;
  const uploadedCount = state.onboardingDocuments.length;

  metricGrid.innerHTML = [
    ["Hired employees", hires.length, "Ready for onboarding"],
    ["Complete packets", completedCount, "All required documents detected"],
    ["Needs documents", Math.max(hires.length - completedCount, 0), "Awaiting uploads"],
    ["Uploaded files", uploadedCount, "Available for HR review"]
  ]
    .map(
      ([label, value, note]) => `
        <article class="metric-card">
          <strong>${escapeHtml(String(value))}</strong>
          <span>${escapeHtml(label)}</span>
          <b>${escapeHtml(note)}</b>
        </article>
      `
    )
    .join("");

  $("#onboardingHireRoster").innerHTML = hires.length
    ? hires
        .map((application) => {
          const job = jobById(application.job_id);
          const completion = onboardingCompletion(application.id);
          return `
            <button class="onboarding-hire-card${selected?.id === application.id ? " is-selected" : ""}" type="button" data-onboarding-candidate="${escapeAttribute(application.id)}">
              <span>${escapeHtml(application.full_name)}</span>
              <small>${escapeHtml(job?.title || "General application")}</small>
              <b>${completion.completed}/${completion.total} documents</b>
            </button>
          `;
        })
        .join("")
    : `<div class="empty-state compact">Move a candidate to Hired to start onboarding.</div>`;

  $("#onboardingAdminDetail").innerHTML = selected
    ? renderOnboardingAdminDetail(selected)
    : `<div class="empty-state compact">No hired candidate is ready for onboarding yet.</div>`;
}

function renderOnboardingAdminDetail(application) {
  const job = jobById(application.job_id);
  const hierarchy = onboardingHierarchy(application);
  const documents = onboardingDocumentsForApplication(application.id);
  return `
    <div class="section-header compact">
      <div>
        <p class="eyebrow">New hire</p>
        <h2>${escapeHtml(application.full_name)}</h2>
        <p class="summary">${escapeHtml(job?.title || "General application")} · ${escapeHtml(application.email || "No email recorded")}</p>
      </div>
    </div>
    ${renderOnboardingDemographics(application)}
    <form class="onboarding-hierarchy-form" id="onboardingHierarchyForm">
      <input type="hidden" name="application_id" value="${escapeAttribute(application.id)}">
      <div class="section-header compact">
        <div>
          <p class="eyebrow">Organizational hierarchy</p>
          <h2>Employee setup</h2>
        </div>
      </div>
      <div class="form-grid">
        <label class="field">
          <span>Employee ID</span>
          <input name="employee_id" value="${escapeAttribute(hierarchy.employee_id)}" placeholder="BH-1024">
        </label>
        <label class="field">
          <span>Department</span>
          <select name="department_id">${onboardingDepartmentOptions(hierarchy.department_id)}</select>
        </label>
        <label class="field">
          <span>Manager</span>
          <input name="manager_name" value="${escapeAttribute(hierarchy.manager_name)}" placeholder="Manager name">
        </label>
        <label class="field">
          <span>Reports to</span>
          <input name="reports_to" value="${escapeAttribute(hierarchy.reports_to)}" placeholder="Director or team lead">
        </label>
        <label class="field">
          <span>Start date</span>
          <input name="start_date" type="date" value="${escapeAttribute(hierarchy.start_date)}">
        </label>
        <label class="field">
          <span>Work location</span>
          <input name="work_location" value="${escapeAttribute(hierarchy.work_location)}">
        </label>
        <label class="field">
          <span>Employment status</span>
          <select name="employment_type">
            ${["Full Time", "Part Time", "Per Diem"].map(
              (type) => `<option${hierarchy.employment_type === type ? " selected" : ""}>${escapeHtml(type)}</option>`
            ).join("")}
          </select>
        </label>
      </div>
      <button class="secondary-action" type="submit">
        <svg><use href="#icon-database"></use></svg>
        Save hierarchy
      </button>
      <p class="form-message" id="onboardingAdminMessage" role="status"></p>
    </form>
    <section class="onboarding-document-review">
      <div class="section-header compact">
        <div>
          <p class="eyebrow">Documents</p>
          <h2>Checklist and uploaded files</h2>
        </div>
      </div>
      <div class="onboarding-checklist hr-checklist">${renderOnboardingChecklist(application.id)}</div>
      <div class="table-wrap compact-table-wrap">
        <table>
          <thead>
            <tr>
              <th scope="col">Document</th>
              <th scope="col">Scan result</th>
              <th scope="col">Uploaded</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            ${
              documents.length
                ? documents
                    .map(
                      (document) => `
                        <tr>
                          <td>${escapeHtml(document.file_name)}</td>
                          <td>${escapeHtml(onboardingDocumentLabel(document))}</td>
                          <td>${escapeHtml(formatDateTime(document.uploaded_at))}</td>
                          <td>
                            <div class="communication-action-row compact-actions">
                              <button class="table-action" type="button" data-view-onboarding-doc="${escapeAttribute(document.id)}">View</button>
                              <button class="table-action" type="button" data-save-onboarding-doc="${escapeAttribute(document.id)}">Save</button>
                              <button class="table-action" type="button" data-print-onboarding-doc="${escapeAttribute(document.id)}">Print</button>
                            </div>
                          </td>
                        </tr>
                      `
                    )
                    .join("")
                : `<tr><td colspan="4"><div class="empty-state compact">No documents uploaded yet.</div></td></tr>`
            }
          </tbody>
        </table>
      </div>
      <div class="onboarding-document-preview" id="onboardingDocumentPreview">
        <div class="empty-state compact">Select View to preview a document.</div>
      </div>
    </section>
  `;
}

function onboardingDocumentById(documentId) {
  return state.onboardingDocuments.find((document) => document.id === documentId) || null;
}

function canPersistOnboarding(applicationId) {
  return Boolean(hasSupabase && state.session?.accessToken && applicationId && !String(applicationId).startsWith("app-"));
}

function safeStorageFileName(fileName = "") {
  return String(fileName || "document")
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120) || "document";
}

function storageObjectUrl(bucket, path) {
  return `${env.supabaseUrl}/storage/v1/object/${encodeURIComponent(bucket)}/${String(path)
    .split("/")
    .map((part) => encodeURIComponent(part))
    .join("/")}`;
}

async function uploadOnboardingDocumentFile(file, documentId, applicationId) {
  const storagePath = `${applicationId}/${documentId}-${safeStorageFileName(file.name)}`;
  const response = await fetch(storageObjectUrl(onboardingStorageBucket, storagePath), {
    method: "POST",
    headers: {
      apikey: env.supabaseAnonKey,
      Authorization: `Bearer ${state.session.accessToken}`,
      "Content-Type": file.type || "application/octet-stream",
      "x-upsert": "true"
    },
    body: file
  });
  if (!response.ok) throw new Error(await response.text());
  return storagePath;
}

async function saveOnboardingUpload(document, file) {
  if (!canPersistOnboarding(document.application_id)) return document;

  const storagePath = await uploadOnboardingDocumentFile(file, document.id, document.application_id);
  const [created] = await supabaseInsert(
    "onboarding_documents",
    {
      id: document.id,
      application_id: document.application_id,
      uploaded_by: state.session.userId || null,
      file_name: document.file_name,
      file_type: document.file_type,
      file_size: document.file_size,
      storage_bucket: onboardingStorageBucket,
      storage_path: storagePath,
      matched_type_ids: document.matched_type_ids || [],
      scan_summary: document.scan_notes,
      status: "uploaded"
    },
    true
  );

  return normalizeOnboardingDocument({
    ...document,
    ...(created || {}),
    storage_path: storagePath
  });
}

async function recordActivityEvent(eventType, application, details = {}) {
  if (!application) return null;

  const normalizedDetails = activityDetailsForEvent(
    eventType,
    application,
    typeof details === "string" ? { message: details } : details
  );
  const event = normalizeActivityEvent({
    id: newClientId("activity"),
    actor_id: state.session?.userId || "",
    actor_name: normalizedDetails.actor_name,
    actor_role: normalizedDetails.actor_role,
    job_id: application.job_id || "",
    application_id: application.id,
    event_type: eventType,
    details: normalizedDetails,
    event_body: normalizedDetails.message || "",
    created_at: normalizedDetails.created_at || new Date().toISOString()
  });

  state.activityEvents = normalizeActivityEvents([event, ...state.activityEvents]);
  saveLocalActivityEvents(state.activityEvents);

  if (hasSupabase && state.session?.accessToken && application.id && !String(application.id).startsWith("app-")) {
    await supabaseInsert(
      "activity_events",
      {
        actor_id: state.session.userId || null,
        job_id: application.job_id || null,
        application_id: application.id,
        event_type: eventType,
        event_body: JSON.stringify(normalizedDetails)
      },
      true
    ).catch(() => null);
  }

  return event;
}

async function fetchOnboardingDocumentBlob(document) {
  if (!document?.storage_path || !state.session?.accessToken) return null;

  const response = await fetch(storageObjectUrl(document.storage_bucket || onboardingStorageBucket, document.storage_path), {
    headers: {
      apikey: env.supabaseAnonKey,
      Authorization: `Bearer ${state.session.accessToken}`
    }
  });
  if (!response.ok) throw new Error("Document file could not be opened.");
  return response.blob();
}

async function onboardingDocumentUrl(document) {
  if (!document) return "";
  if (document.object_url) return document.object_url;
  const storedBlob = await fetchOnboardingDocumentBlob(document);
  if (storedBlob) {
    document.object_url = URL.createObjectURL(storedBlob);
    if (!document.content_text && document.file_type?.startsWith("text/")) {
      document.content_text = await storedBlob.text();
    }
    return document.object_url;
  }
  const blob = document.file || new Blob([document.content_text || document.scan_notes || document.file_name], {
    type: document.file_type || "text/plain"
  });
  document.object_url = URL.createObjectURL(blob);
  return document.object_url;
}

async function scanOnboardingFile(file, applicationId) {
  let fileText = "";
  try {
    fileText = await file.text();
  } catch (error) {
    fileText = "";
  }

  const scanSource = `${file.name} ${file.type || ""} ${fileText}`.toLowerCase();
  const matchedTypeIds = onboardingDocumentTypes
    .filter((type) => type.keywords.some((keyword) => scanSource.includes(keyword.toLowerCase())))
    .map((type) => type.id);
  const matchedLabels = matchedTypeIds.map((typeId) => documentTypeById(typeId)?.label).filter(Boolean);

  return {
    id: newClientId("on-doc"),
    application_id: applicationId,
    file_name: file.name,
    file_type: file.type || "application/octet-stream",
    file_size: file.size || 0,
    matched_type_ids: matchedTypeIds,
    uploaded_at: new Date().toISOString(),
    scan_notes: matchedLabels.length
      ? `Detected ${matchedLabels.join(", ")}.`
      : "No required document sheet was detected. HR review is needed.",
    content_text: fileText,
    file,
    object_url: URL.createObjectURL(file)
  };
}

async function handleOnboardingUploadSubmit(event) {
  event.preventDefault();
  const application = selectedOnboardingApplication();
  const input = $("#onboardingDocumentUpload");
  const files = Array.from(input?.files || []);
  if (!application) {
    showMessage("#onboardingUploadMessage", "Select a hired employee first.");
    return;
  }
  if (!files.length) {
    showMessage("#onboardingUploadMessage", "Choose at least one document to upload.");
    return;
  }

  const scannedDocuments = [];
  let liveSaveFailed = false;
  for (const file of files) {
    const scannedDocument = await scanOnboardingFile(file, application.id);
    try {
      scannedDocuments.push(await saveOnboardingUpload(scannedDocument, file));
    } catch (error) {
      liveSaveFailed = true;
      scannedDocuments.push(scannedDocument);
    }
  }
  state.onboardingDocuments = [
    ...scannedDocuments.map(normalizeOnboardingDocument),
    ...state.onboardingDocuments
  ];
  input.value = "";
  const detectedCount = scannedDocuments.reduce((count, document) => count + (document.matched_type_ids?.length || 0), 0);
  await recordActivityEvent(
    "onboarding_documents_uploaded",
    application,
    `${scannedDocuments.length} onboarding ${scannedDocuments.length === 1 ? "document was" : "documents were"} uploaded.`
  );
  showMessage(
    "#onboardingUploadMessage",
    liveSaveFailed
      ? "Upload scanned locally, but Supabase document storage needs the onboarding migration and storage policies."
      : detectedCount
      ? `Upload complete. ${detectedCount} checklist item${detectedCount === 1 ? "" : "s"} detected.`
      : "Upload complete. HR review is needed for these files."
  );
  renderEmployeeOnboarding();
  renderHrOnboarding();
}

async function handleOnboardingHierarchySubmit(event) {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget));
  const applicationId = data.application_id;
  const department = getDepartmentById(data.department_id);
  const onboarding = normalizeOnboardingRecord({
    employee_id: data.employee_id,
    department_id: data.department_id,
    department_name: department?.name || "",
    manager_name: data.manager_name,
    reports_to: data.reports_to,
    start_date: data.start_date,
    work_location: data.work_location,
    employment_type: data.employment_type
  });
  let selectedApplication = applicationById(applicationId);

  state.applications = state.applications.map((application) => {
    if (application.id !== applicationId) return application;
    selectedApplication = application;
    return {
      ...application,
      onboarding
    };
  });
  renderHrOnboarding();
  showMessage("#onboardingAdminMessage", "Saving onboarding hierarchy...");

  if (canPersistOnboarding(applicationId)) {
    try {
      const [saved] = await supabaseUpsert(
        "onboarding_records",
        {
          application_id: applicationId,
          employee_id: onboarding.employee_id || null,
          department_id: onboarding.department_id || null,
          department_name: onboarding.department_name || null,
          manager_name: onboarding.manager_name || null,
          reports_to: onboarding.reports_to || null,
          start_date: onboarding.start_date || null,
          work_location: onboarding.work_location || null,
          employment_type: onboarding.employment_type || null,
          created_by: state.session.userId || null,
          updated_by: state.session.userId || null
        },
        true,
        "application_id"
      );
      if (saved) {
        state.applications = state.applications.map((application) =>
          application.id === applicationId
            ? { ...application, onboarding: normalizeOnboardingRecord(saved) }
            : application
        );
      }
      await recordActivityEvent(
        "onboarding_hierarchy_updated",
        selectedApplication,
        "Onboarding hierarchy and employee setup details were updated."
      );
      renderHrOnboarding();
      showMessage("#onboardingAdminMessage", "Onboarding hierarchy saved.");
      return;
    } catch (error) {
      renderHrOnboarding();
      await recordActivityEvent(
        "onboarding_hierarchy_updated",
        selectedApplication,
        "Onboarding hierarchy and employee setup details were updated."
      );
      showMessage("#onboardingAdminMessage", "Saved locally. Run the onboarding Supabase migration to save this permanently.");
      return;
    }
  }

  await recordActivityEvent(
    "onboarding_hierarchy_updated",
    selectedApplication,
    "Onboarding hierarchy and employee setup details were updated."
  );
  showMessage("#onboardingAdminMessage", "Onboarding hierarchy saved for this preview.");
}

async function renderOnboardingDocumentPreview(document) {
  const target = $("#onboardingDocumentPreview");
  if (!target || !document) return;
  target.innerHTML = `<div class="empty-state compact">Opening document...</div>`;
  let url = "";
  try {
    url = await onboardingDocumentUrl(document);
  } catch (error) {
    target.innerHTML = `<div class="empty-state compact">Document could not be opened. Check Supabase storage access.</div>`;
    return;
  }
  const isImage = document.file_type?.startsWith("image/");
  const isPdf = document.file_type === "application/pdf" || document.file_name.toLowerCase().endsWith(".pdf");
  target.innerHTML = `
    <div class="document-preview-header">
      <div>
        <strong>${escapeHtml(document.file_name)}</strong>
        <p>${escapeHtml(document.scan_notes || "Uploaded for HR review.")}</p>
      </div>
      <span class="status-pill">${escapeHtml(onboardingDocumentLabel(document))}</span>
    </div>
    ${
      isImage
        ? `<img src="${escapeAttribute(url)}" alt="${escapeAttribute(document.file_name)}">`
        : isPdf
          ? `<iframe src="${escapeAttribute(url)}" title="${escapeAttribute(document.file_name)}"></iframe>`
          : `<pre>${escapeHtml(document.content_text || "Preview is not available for this file type. Use Save to download the uploaded document.")}</pre>`
    }
  `;
}

async function saveOnboardingDocument(document) {
  if (!document) return;
  const link = window.document.createElement("a");
  link.href = await onboardingDocumentUrl(document);
  link.download = document.file_name || "onboarding-document";
  window.document.body.appendChild(link);
  link.click();
  link.remove();
}

async function printOnboardingDocument(document) {
  if (!document) return;
  const printWindow = window.open("", "_blank");
  if (!printWindow) return;
  const url = await onboardingDocumentUrl(document);
  const isEmbeddable =
    document.file_type?.startsWith("image/") ||
    document.file_type === "application/pdf" ||
    document.file_name.toLowerCase().endsWith(".pdf");
  printWindow.document.write(`
    <!doctype html>
    <html>
      <head>
        <title>${escapeHtml(document.file_name)}</title>
        <style>
          body { margin: 24px; font-family: Arial, sans-serif; color: #1c2f43; }
          iframe, img { width: 100%; min-height: 85vh; border: 0; object-fit: contain; }
          pre { white-space: pre-wrap; font-size: 13px; line-height: 1.5; }
        </style>
      </head>
      <body>
        <h1>${escapeHtml(document.file_name)}</h1>
        ${
          isEmbeddable
            ? document.file_type?.startsWith("image/")
              ? `<img src="${escapeAttribute(url)}" alt="${escapeAttribute(document.file_name)}">`
              : `<iframe src="${escapeAttribute(url)}" title="${escapeAttribute(document.file_name)}"></iframe>`
            : `<pre>${escapeHtml(document.content_text || document.scan_notes || "Document preview unavailable.")}</pre>`
        }
        <script>window.addEventListener("load", () => window.print());</script>
      </body>
    </html>
  `);
  printWindow.document.close();
}

function ensureManualMessage(application) {
  const templates = activeCommunicationTemplates().filter((template) => template.status === "active");
  const selectedTemplate =
    communicationTemplateById(state.manualTemplateId) ||
    templates[0] ||
    activeCommunicationTemplates()[0];
  if (!selectedTemplate) return;

  if (!state.manualTemplateId || !state.manualSubject || !state.manualBody) {
    setManualMessageFromTemplate(application, selectedTemplate.id);
  }
}

function setManualMessageFromTemplate(application, templateId) {
  const template = communicationTemplateById(templateId);
  if (!template) return;
  const sender = senderAccountById(state.senderAccounts[0]?.id);
  const context = communicationContext(application, {
    sender,
    sender_email: sender.email,
    reply_to: sender.reply_to
  });
  state.manualTemplateId = template.id;
  state.manualSubject = renderTemplateString(template.subject, context);
  state.manualBody = renderTemplateString(template.body, context);
}

function renderCandidateCommunications(application) {
  ensureManualMessage(application);
  const templates = activeCommunicationTemplates().filter((template) => template.status === "active");
  const sender = senderAccountById(state.senderAccounts[0]?.id);
  const templateOptions = templates.length
    ? templates
        .map(
          (template) => `<option value="${escapeHtml(template.id)}"${template.id === state.manualTemplateId ? " selected" : ""}>${escapeHtml(template.name)}</option>`
        )
        .join("")
    : `<option value="">No active templates</option>`;
  const senderOptions = state.senderAccounts
    .map(
      (account) => `<option value="${escapeHtml(account.id)}">${escapeHtml(account.name)} · ${escapeHtml(account.email)}</option>`
    )
    .join("");

  return `
    <div class="communications-workspace">
      <section class="manual-email-panel">
        <div class="section-header compact">
          <div>
            <p class="eyebrow">Manual email</p>
            <h2>Send message</h2>
          </div>
        </div>
        <form class="manual-message-form" id="manualCommunicationForm">
          <div class="form-grid">
            <label class="field">
              <span>Template</span>
              <select name="template_id" id="manualTemplateSelect">${templateOptions}</select>
            </label>
            <label class="field">
              <span>Sender account</span>
              <select name="sender_account_id" id="manualSenderAccountSelect">${senderOptions}</select>
            </label>
            <label class="field">
              <span>Reply-to</span>
              <input name="reply_to" value="${escapeHtml(sender.reply_to)}">
            </label>
            <label class="field wide">
              <span>Subject</span>
              <input name="subject" id="manualCommunicationSubject" required value="${escapeHtml(state.manualSubject)}">
            </label>
            <label class="field wide">
              <span>Message</span>
              <textarea name="body" id="manualCommunicationBody" required rows="7">${escapeHtml(state.manualBody)}</textarea>
            </label>
          </div>
          <button class="primary-action small" type="submit">
            <svg><use href="#icon-send"></use></svg>
            Send email
          </button>
          <p class="form-message" id="manualCommunicationMessage" role="status"></p>
        </form>
      </section>

      <section class="communication-history-panel">
        <div class="section-header compact">
          <div>
            <p class="eyebrow">Communications</p>
            <h2>Email history</h2>
          </div>
          <label class="field compact-field communication-search">
            <span>Search history</span>
            <input id="communicationSearch" type="search" value="${escapeHtml(state.communicationQuery)}" placeholder="Subject or message">
          </label>
        </div>
        <div class="communication-history" id="communicationHistory">
          ${renderCommunicationHistory(application)}
        </div>
      </section>
    </div>
  `;
}

function renderCommunicationHistory(application) {
  const query = state.communicationQuery.trim().toLowerCase();
  const records = state.communications
    .filter((record) => record.application_id === application.id)
    .filter((record) => {
      if (!query) return true;
      return [record.subject, record.body, record.sender_email, record.reply_to, record.status, record.delivery_status]
        .join(" ")
        .toLowerCase()
        .includes(query);
    });

  if (!records.length) {
    return `<div class="empty-state compact">No matching communications yet.</div>`;
  }

  return records
    .map(
      (record) => `
        <article class="communication-card">
          <div class="communication-card-header">
            <div>
              <strong>${escapeHtml(record.subject)}</strong>
              <span>${escapeHtml(formatDateTime(record.created_at))} · ${escapeHtml(record.send_type)}</span>
            </div>
            <span class="status-pill ${escapeHtml(record.status)}">${escapeHtml(formatStatus(record.delivery_status || record.status))}</span>
          </div>
          <div class="communication-meta-row">
            <span>From ${escapeHtml(record.sender_email)}</span>
            <span>Reply-to ${escapeHtml(record.reply_to || record.sender_email)}</span>
          </div>
          ${
            record.error_message
              ? `<p class="form-message is-error">${escapeHtml(record.error_message)}</p>`
              : ""
          }
          <details>
            <summary>View email content</summary>
            <div class="email-preview-body">${renderEmailBody(record.body)}</div>
          </details>
          <button class="table-action" type="button" data-resend-communication="${escapeHtml(record.id)}">
            Resend
          </button>
        </article>
      `
    )
    .join("");
}

function renderCommunicationSettings() {
  renderTemplateLibrary();
  renderAutomationRules();
  renderSenderAccounts();
}

function renderTemplateLibrary() {
  const table = $("#templatesTable");
  const form = $("#communicationTemplateForm");
  if (!table || !form) return;

  const templates = activeCommunicationTemplates();
  const selected =
    communicationTemplateById(state.selectedTemplateId) ||
    templates[0] ||
    normalizeCommunicationTemplate({
      id: "",
      name: "",
      subject: "",
      body: "",
      category: "General",
      template_type: "Automated email",
      status: "active"
    });
  if (!state.selectedTemplateId && selected.id) state.selectedTemplateId = selected.id;

  table.innerHTML = templates.length
    ? templates
        .map(
          (template) => `
            <article class="template-list-card ${template.id === state.selectedTemplateId ? "is-selected" : ""}">
              <div class="template-list-header">
                <div>
                  <span class="template-list-title">${escapeHtml(template.name)}</span>
                  <div class="template-list-meta">
                    <span>Category: ${escapeHtml(template.category)}</span>
                    <span>Template type: ${escapeHtml(template.template_type)}</span>
                  </div>
                </div>
                <div class="template-list-actions">
                  <span class="status-pill ${escapeHtml(template.status)}">${escapeHtml(formatStatus(template.status))}</span>
                  <button class="table-action" type="button" data-select-template="${escapeHtml(template.id)}">
                    Edit
                  </button>
                </div>
              </div>
              <p class="template-subject">${escapeHtml(template.subject)}</p>
              <details class="template-content-details">
                <summary>View template content</summary>
                <div class="email-preview-body">${renderEmailBody(template.body)}</div>
              </details>
            </article>
          `
        )
        .join("")
    : `<div class="empty-state compact">No active templates.</div>`;

  form.elements.template_id.value = selected.id || "";
  form.elements.name.value = selected.name || "";
  form.elements.category.value = selected.category || "General";
  form.elements.template_type.value = normalizeTemplateType(selected.template_type);
  form.elements.status.value = selected.status || "active";
  form.elements.subject.value = selected.subject || "";
  form.elements.body.value = selected.body || "";

  $("#mergeFieldChips").innerHTML = communicationMergeFields
    .map(
      (field) => `
        <button class="merge-field-chip" type="button" data-merge-field="${escapeHtml(field.key)}" title="${escapeHtml(field.label)}">
          {{${escapeHtml(field.key)}}}
        </button>
      `
    )
    .join("");

  renderTemplatePreview();
}

function renderTemplatePreview() {
  const preview = $("#templatePreview");
  const form = $("#communicationTemplateForm");
  if (!preview || !form) return;

  const data = Object.fromEntries(new FormData(form));
  const context = communicationContext(state.applications[0] || {}, {
    interview_date_time: "Tuesday, August 18 at 10:00 AM",
    offer_details: "Base compensation, benefits, and start date will be confirmed in the written offer."
  });
  const subject = renderTemplateString(data.subject, context);
  const body = renderTemplateString(data.body, context);

  preview.innerHTML = `
    <div class="preview-subject">
      <span>Subject</span>
      <strong>${escapeHtml(subject || "Template subject preview")}</strong>
    </div>
    <div class="email-preview-body">
      ${renderEmailBody(body || "Template message preview")}
    </div>
  `;
}

function renderAutomationRules() {
  const table = $("#automationRulesTable");
  const form = $("#automationRuleForm");
  if (!table || !form) return;

  const selected =
    state.automationRules.find((rule) => rule.id === state.selectedAutomationRuleId) ||
    state.automationRules[0] ||
    normalizeAutomationRule({
      id: "",
      name: "",
      trigger_event: "candidate_applies",
      template_id: activeCommunicationTemplates()[0]?.id || "",
      status: "active"
    });
  if (!state.selectedAutomationRuleId && selected.id) state.selectedAutomationRuleId = selected.id;

  table.innerHTML = state.automationRules.length
    ? state.automationRules
        .map((rule) => {
          const template = communicationTemplateById(rule.template_id);
          return `
            <tr class="${rule.id === state.selectedAutomationRuleId ? "is-selected" : ""}">
              <td>
                <strong>${escapeHtml(rule.name)}</strong>
                <div class="table-meta">
                  <span>${escapeHtml(rule.action_type || "send_email")}</span>
                </div>
              </td>
              <td>${escapeHtml(communicationTriggerLabel(rule.trigger_event))}</td>
              <td>${escapeHtml(rule.pipeline_stage ? pipelineLabel(rule.pipeline_stage) : "Any")}</td>
              <td>${escapeHtml(template?.name || "Template missing")}</td>
              <td>${escapeHtml(communicationDelayLabel(rule.delay_minutes))}</td>
              <td><span class="status-pill ${escapeHtml(rule.status)}">${escapeHtml(formatStatus(rule.status))}</span></td>
              <td>
                <button class="table-action" type="button" data-select-automation-rule="${escapeHtml(rule.id)}">
                  Edit
                </button>
              </td>
            </tr>
          `;
        })
        .join("")
    : `
      <tr>
        <td colspan="7">
          <div class="empty-state compact">No automation rules yet.</div>
        </td>
      </tr>
    `;

  form.elements.rule_id.value = selected.id || "";
  form.elements.name.value = selected.name || "";
  form.elements.trigger_event.innerHTML = communicationTriggerEvents
    .map(
      (event) => `<option value="${escapeHtml(event.id)}"${event.id === selected.trigger_event ? " selected" : ""}>${escapeHtml(event.label)}</option>`
    )
    .join("");
  form.elements.pipeline_stage.innerHTML = [
    `<option value="">Any stage or not applicable</option>`,
    ...pipelineEntries().map(
      ([stage, label]) => `<option value="${escapeHtml(stage)}"${stage === selected.pipeline_stage ? " selected" : ""}>${escapeHtml(label)}</option>`
    )
  ].join("");
  form.elements.template_id.innerHTML = activeCommunicationTemplates()
    .map(
      (template) => `<option value="${escapeHtml(template.id)}"${template.id === selected.template_id ? " selected" : ""}>${escapeHtml(template.name)}</option>`
    )
    .join("");
  form.elements.sender_account_id.innerHTML = state.senderAccounts
    .map(
      (account) => `<option value="${escapeHtml(account.id)}"${account.id === selected.sender_account_id ? " selected" : ""}>${escapeHtml(account.name)} · ${escapeHtml(account.email)}</option>`
    )
    .join("");
  form.elements.delay_minutes.innerHTML = communicationDelayOptions
    .map(
      (option) => `<option value="${option.value}"${option.value === selected.delay_minutes ? " selected" : ""}>${escapeHtml(option.label)}</option>`
    )
    .join("");
  form.elements.sender_email.value = selected.sender_email || senderAccountById(selected.sender_account_id).email;
  form.elements.reply_to.value = selected.reply_to || senderAccountById(selected.sender_account_id).reply_to;
  form.elements.status.value = selected.status || "active";

  renderStageAutomationMatrix();
  renderPipelineAutomationPreview();
}

function renderStageAutomationMatrix() {
  const matrix = $("#stageAutomationMatrix");
  if (!matrix) return;

  matrix.innerHTML = pipelineEntries()
    .map(([stage, label]) => {
      const rules = state.automationRules.filter(
        (rule) => rule.trigger_event === "candidate_stage_changed" && rule.pipeline_stage === stage
      );
      return `
        <article class="stage-automation-card">
          <div>
            <strong>${escapeHtml(label)}</strong>
            <span>${rules.length} ${rules.length === 1 ? "rule" : "rules"}</span>
          </div>
          ${
            rules.length
              ? `<ul>${rules.map((rule) => `<li>${escapeHtml(rule.name)}</li>`).join("")}</ul>`
              : `<p class="summary">No stage automations attached.</p>`
          }
        </article>
      `;
    })
    .join("");
}

function renderSenderAccounts() {
  const list = $("#senderAccountList");
  if (!list) return;

  list.innerHTML = state.senderAccounts
    .map(
      (account) => `
        <article class="sender-account-card">
          <div>
            <strong>${escapeHtml(account.name)}</strong>
            <span>${escapeHtml(account.email)}</span>
          </div>
          <span class="status-pill ${escapeHtml(account.dns_status)}">${escapeHtml(formatStatus(account.dns_status))}</span>
        </article>
      `
    )
    .join("");
}

function renderPipeline() {
  $("#pipelineBoard").innerHTML = pipelineEntries()
    .map(([stage, label]) => {
      const applications = state.applications.filter((application) => application.status === stage);
      return `
        <section class="pipeline-column">
          <h3>${escapeHtml(label)} <span>${applications.length}</span></h3>
          ${applications.length ? applications.map(renderCandidateCard).join("") : `<div class="empty-state">No candidates</div>`}
        </section>
      `;
    })
    .join("");
}

function renderCandidateCard(application) {
  const job = state.jobs.find((item) => item.id === application.job_id);
  const nextStage = state.role === "hiring_manager" ? getManagerStage(application.status) : getNextStage(application.status);
  const actionLabel =
    state.role === "hiring_manager"
      ? nextStage
        ? "Submit scorecard"
        : "View profile"
      : nextStage
        ? `Move to ${workflowForJob(job).stages?.[nextStage] || pipelineLabel(nextStage)}`
        : "Keep warm";
  return `
    <article class="candidate-card">
      <div>
        <h4>${escapeHtml(application.full_name)}</h4>
        <div class="candidate-meta">
          <span>${escapeHtml(job?.title || "General application")}</span>
          <span>${escapeHtml(application.source || "Career site")}</span>
        </div>
      </div>
      <div class="tag-row">
        <span class="stage-pill">${escapeHtml(workflowLabelForApplication(application))}</span>
        <span class="tag">${escapeHtml(String(application.score || 72))} match</span>
      </div>
      <div class="candidate-actions">
        <button class="candidate-action" type="button" data-candidate-action="${escapeHtml(application.id)}">
          ${escapeHtml(actionLabel)}
        </button>
      </div>
    </article>
  `;
}

function renderPermissions() {
  const permissions = [
    ["Recruiter", ["Create and edit requisitions", "Screen and move candidates", "Send interview packets"]],
    ["Hiring manager", ["Review assigned candidates", "Submit scorecards", "Approve offer recommendations"]],
    ["Admin", ["Manage users and roles", "Configure stages and policies", "View audit-ready reports"]]
  ];

  $("#permissionsGrid").innerHTML = permissions
    .map(
      ([role, items]) => `
        <article class="permission-item">
          <h3>${escapeHtml(role)}</h3>
          <ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </article>
      `
    )
    .join("");
}

function renderBoardSettingsForm() {
  const form = $("#boardSettingsForm");
  if (!form) return;

  const settings = normalizeBoardSettings(state.boardSettings);
  form.elements.hero_image_url.value = settings.hero_image_url;
  form.elements.hero_eyebrow.value = settings.hero_eyebrow;
  form.elements.hero_title.value = settings.hero_title;
  form.elements.hero_subtitle.value = settings.hero_subtitle;
  form.elements.overlay_opacity.value = settings.overlay_opacity;
}

function renderPipelineSettingsForm() {
  const form = $("#pipelineSettingsForm");
  if (!form) return;

  const labels = pipelineLabels();
  pipelineStages.forEach((stage) => {
    form.elements[stage].value = labels[stage] || defaultPipelineLabels[stage];
  });
  $("#pipelineSettingsPreview").innerHTML = pipelineEntries()
    .map(
      ([stage, label], index) => `
        <span class="pipeline-settings-chip">
          <b>${index + 1}</b>
          ${escapeHtml(label)}
        </span>
      `
    )
    .join("");
  renderPipelineAutomationPreview();
}

function renderPipelineAutomationPreview() {
  const preview = $("#pipelineAutomationPreview");
  if (!preview) return;

  preview.innerHTML = pipelineEntries()
    .map(([stage, label]) => {
      const rules = state.automationRules.filter(
        (rule) => rule.trigger_event === "candidate_stage_changed" && rule.pipeline_stage === stage
      );
      return `
        <article>
          <strong>${escapeHtml(label)}</strong>
          <span>${rules.length ? rules.map((rule) => rule.name).join(", ") : "No communication rules"}</span>
        </article>
      `;
    })
    .join("");
}

function renderJobWorkflowPreview() {
  const preview = $("#jobWorkflowPreview");
  const select = $("#jobWorkflowSelect");
  if (!preview || !select) return;

  const workflow = workflowById(select.value) || defaultWorkflow();
  const accessLabel = workflowDepartmentLabel(workflow);
  preview.innerHTML = `
    <article class="workflow-preview-card">
      <div>
        <span>Selected workflow</span>
        <strong>${escapeHtml(workflow.name)}</strong>
        <p>${escapeHtml(accessLabel)}</p>
      </div>
      <div class="pipeline-chip-row">
        ${workflowEntries(workflow)
          .map(([, label]) => `<span class="pipeline-chip">${escapeHtml(label)}</span>`)
          .join("")}
      </div>
    </article>
  `;
}

function workflowDepartmentLabel(workflow = {}) {
  const ids = Array.isArray(workflow.department_ids) ? workflow.department_ids : [];
  if (!ids.length) return "Available to all departments";
  const names = ids
    .map((id) => getDepartmentById(id)?.name)
    .filter(Boolean)
    .sort((a, b) => a.localeCompare(b));
  return names.length ? `Available to ${names.join(", ")}` : "Department access needs review";
}

function renderWorkflowSettings() {
  const form = $("#workflowSettingsForm");
  const table = $("#workflowTable");
  if (!form || !table) return;

  const selected =
    state.selectedWorkflowId === "new-workflow"
      ? normalizeWorkflow({ id: "", name: "", status: "active", stages: defaultPipelineLabels })
      : workflowById(state.selectedWorkflowId) ||
        state.workflows[0] ||
        normalizeWorkflow(defaultWorkflows[0]);
  if (!state.selectedWorkflowId && selected.id) state.selectedWorkflowId = selected.id;

  table.innerHTML = state.workflows.length
    ? state.workflows
        .map(
          (workflow) => `
            <tr class="${workflow.id === state.selectedWorkflowId ? "is-selected" : ""}">
              <td>
                <strong>${escapeHtml(workflow.name)}</strong>
                <div class="table-meta">
                  ${workflowEntries(workflow)
                    .map(([, label]) => `<span>${escapeHtml(label)}</span>`)
                    .join("")}
                  <span>${escapeHtml(workflowDepartmentLabel(workflow))}</span>
                </div>
              </td>
              <td><span class="status-pill ${escapeHtml(workflow.status)}">${escapeHtml(formatStatus(workflow.status))}</span></td>
              <td>
                <button class="table-action" type="button" data-select-workflow="${escapeHtml(workflow.id)}">
                  Edit
                </button>
              </td>
            </tr>
          `
        )
        .join("")
    : `
      <tr>
        <td colspan="3">
          <div class="empty-state compact">No workflows have been created yet.</div>
        </td>
      </tr>
    `;

  form.elements.workflow_id.value = selected.id || "";
  form.elements.name.value = selected.name || "";
  form.elements.status.value = selected.status || "active";
  pipelineStages.forEach((stage) => {
    form.elements[stage].value = selected.stages?.[stage] || defaultPipelineLabels[stage];
  });
  renderWorkflowDepartmentPrompt();
}

function renderWorkflowDepartmentPrompt() {
  const dialog = $("#workflowDepartmentPrompt");
  const form = $("#workflowDepartmentForm");
  const choices = $("#workflowDepartmentChoices");
  if (!dialog || !form || !choices) return;

  const workflow = workflowById(state.pendingWorkflowDepartmentId || state.selectedWorkflowId);
  if (!workflow || !state.pendingWorkflowDepartmentId) {
    dialog.hidden = true;
    return;
  }

  const allowedIds = new Set(workflow.department_ids || []);
  const departments = parentDepartments();
  form.elements.workflow_id.value = workflow.id;
  form.elements.allow_all.checked = allowedIds.size === 0;
  choices.innerHTML = departments.length
    ? departments
        .map(
          (department) => `
            <label class="toggle-row">
              <input type="checkbox" name="department_ids" value="${escapeAttribute(department.id)}"${allowedIds.has(department.id) ? " checked" : ""}>
              <span>${escapeHtml(department.name)}</span>
            </label>
          `
        )
        .join("")
    : `<div class="empty-state compact">Create departments first, or allow all departments.</div>`;
  dialog.hidden = false;
}

function openWorkflowDepartmentPrompt(workflowId) {
  state.pendingWorkflowDepartmentId = workflowId;
  renderWorkflowDepartmentPrompt();
}

function closeWorkflowDepartmentPrompt() {
  state.pendingWorkflowDepartmentId = "";
  $("#workflowDepartmentPrompt").hidden = true;
}

async function saveWorkflowDepartmentAccess(workflow) {
  if (!workflow) return;
  if (hasSupabase && state.session?.accessToken) {
    return persistWorkflow(workflow);
  }
  return { rows: [], supportsDepartmentAccess: true };
}

async function persistWorkflow(workflow) {
  try {
    return { rows: await supabaseUpsert("workflows", workflow, true), supportsDepartmentAccess: true };
  } catch (error) {
    const { department_ids, ...legacyWorkflow } = workflow;
    return { rows: await supabaseUpsert("workflows", legacyWorkflow, true), supportsDepartmentAccess: false };
  }
}

function renderProfileForm() {
  const form = $("#profileForm");
  if (!form) return;

  form.elements.avatar_url.value = state.profile.avatar_url;
  form.elements.full_name.value = state.profile.full_name || profileDisplayName();
  form.elements.email.value = state.profile.email || state.session?.email || "";
  form.elements.title.value = state.profile.title;
  form.elements.department.value = state.profile.department;
}

function populateJobDepartmentControls() {
  const departmentSelect = $("#jobDepartmentSelect");
  const subdepartmentSelect = $("#jobSubdepartmentSelect");
  const parents = parentDepartments();
  const currentDepartment = departmentSelect.value;
  const selectedDepartment = parents.some((department) => department.id === currentDepartment)
    ? currentDepartment
    : parents[0]?.id || "";

  departmentSelect.innerHTML = parents.length
    ? parents
        .map((department) => `<option value="${escapeHtml(department.id)}">${escapeHtml(department.name)}</option>`)
        .join("")
    : `<option value="">Create a department in Settings first</option>`;
  departmentSelect.value = selectedDepartment;
  subdepartmentSelect.disabled = !selectedDepartment || departmentSelect.disabled;
  populateSubdepartmentControls(selectedDepartment, subdepartmentSelect.value);
  populateWorkflowControls();
}

function populateSubdepartmentControls(parentId, selectedChildId = "") {
  const subdepartmentSelect = $("#jobSubdepartmentSelect");
  const children = childDepartments(parentId);
  subdepartmentSelect.innerHTML = [
    `<option value="">None</option>`,
    ...children.map((department) => `<option value="${escapeHtml(department.id)}">${escapeHtml(department.name)}</option>`)
  ].join("");
  subdepartmentSelect.value = children.some((department) => department.id === selectedChildId) ? selectedChildId : "";
}

function populateParentDepartmentSelect() {
  const select = $("#parentDepartmentSelect");
  const selected = select.value;
  const parents = parentDepartments();
  select.innerHTML = [
    `<option value="">None - create agency department</option>`,
    ...parents.map((department) => `<option value="${escapeHtml(department.id)}">${escapeHtml(department.name)}</option>`)
  ].join("");
  select.value = parents.some((department) => department.id === selected) ? selected : "";
}

function populateWorkflowControls() {
  const select = $("#jobWorkflowSelect");
  if (!select) return;

  const departmentId = $("#jobDepartmentSelect")?.value || "";
  const workflows = workflowsForDepartment(departmentId);
  const selected = workflows.some((workflow) => workflow.id === select.value) ? select.value : defaultWorkflow(departmentId).id;
  select.innerHTML = workflows.length
    ? workflows.map((workflow) => `<option value="${escapeHtml(workflow.id)}">${escapeHtml(workflow.name)}</option>`).join("")
    : `<option value="">Create a workflow in Settings first</option>`;
  select.value = selected;
  renderJobWorkflowPreview();
}


function renderDepartmentSettings() {
  populateParentDepartmentSelect();
  const parents = parentDepartments();
  const countLabel = `${parents.length} parent ${parents.length === 1 ? "department" : "departments"}`;
  const count = $("#departmentListCount");
  if (count) count.textContent = countLabel;

  $("#departmentTree").innerHTML = parents.length
    ? parents.map(renderDepartmentGroup).join("")
    : `<div class="empty-state compact">No departments have been created yet.</div>`;
}

function renderDepartmentGroup(parent) {
  const children = childDepartments(parent.id);
  const expanded = state.expandedDepartmentIds.has(parent.id);
  const childRows = children
    .map(
      (child) => `
        ${renderDepartmentListRow(child, { isChild: true })}
        ${state.addingDepartmentAnchorId === child.id ? renderInlineDepartmentAddRow(state.addingDepartmentParentId, true) : ""}
      `
    )
    .join("");
  return `
    <section class="department-group${expanded ? " is-expanded" : ""}">
      ${renderDepartmentListRow(parent, { hasChildren: Boolean(children.length), expanded })}
      ${state.addingDepartmentAnchorId === parent.id ? renderInlineDepartmentAddRow(parent.id, false) : ""}
      ${
        expanded && children.length
          ? `<div class="department-child-list">${childRows}</div>`
          : ""
      }
    </section>
  `;
}

function renderDepartmentListRow(department, options = {}) {
  const { hasChildren = false, expanded = false, isChild = false } = options;
  const typeLabel = department.parent_id ? "Subdepartment" : "Parent department";
  return `
    <article class="department-list-row${isChild ? " is-child" : ""}" data-department-row="${escapeAttribute(department.id)}">
      ${
        hasChildren
          ? `<button class="department-expand-button" type="button" data-toggle-department="${escapeAttribute(department.id)}" aria-expanded="${expanded}">
              <span aria-hidden="true">${expanded ? "&#9662;" : "&#9656;"}</span>
            </button>`
          : `<span class="department-expand-spacer"></span>`
      }
      <input class="department-name-input" data-department-name value="${escapeAttribute(department.name)}" aria-label="${escapeAttribute(typeLabel)} name">
      <div class="department-row-actions">
        <button class="department-add-button" type="button" data-add-department="${escapeAttribute(department.id)}" aria-label="Add department near ${escapeAttribute(department.name)}">
          <span aria-hidden="true">+</span>
        </button>
        <button class="secondary-action small" type="button" data-move-department="${escapeAttribute(department.id)}">
          Move
        </button>
        <button class="danger-action" type="button" data-delete-department="${escapeAttribute(department.id)}">
          Delete
        </button>
      </div>
    </article>
  `;
}

function renderInlineDepartmentAddRow(parentId, isChild = false) {
  return `
    <form class="department-inline-add${isChild ? " is-child" : ""}" data-inline-department-form>
      <input type="hidden" name="parent_id" value="${escapeAttribute(parentId || "")}">
      <span class="department-expand-spacer"></span>
      <input class="department-name-input" name="department_name" placeholder="New department name" aria-label="New department name" required>
      <div class="department-inline-actions">
        <button class="primary-action small" type="submit">Create</button>
        <button class="secondary-action small" type="button" data-cancel-inline-department>Cancel</button>
      </div>
    </form>
  `;
}

function getNextStage(status) {
  const index = pipelineStages.indexOf(status);
  return index >= 0 && index < pipelineStages.length - 1 ? pipelineStages[index + 1] : null;
}

function getManagerStage(status) {
  return status === "interview" ? "offer" : null;
}

function formatStatus(status = "") {
  return status
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function normalizeJobStatus(status = "draft") {
  return jobStatusOptions.includes(status) ? status : "draft";
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttribute(value) {
  return escapeHtml(value);
}

function showMessage(selector, message) {
  const element = $(selector);
  if (!element) return;
  element.textContent = message;
  window.setTimeout(() => {
    if (element.textContent === message) element.textContent = "";
  }, 5000);
}

function setAuthLoading(isLoading, message = "Signing in securely...") {
  const form = $("#authForm");
  const panel = $("#authLoadingPanel");
  const text = $("#authLoadingText");
  const submitButton = $("#authSubmitButton");
  const resetButton = $("#resetPasswordButton");
  const usernameInput = $("#authUsernameField input");
  const passwordInput = $("#authPasswordField input");
  form?.classList.toggle("is-loading", isLoading);
  form?.setAttribute("aria-busy", String(isLoading));
  if (panel) panel.hidden = !isLoading;
  if (text) text.textContent = message;
  if (submitButton) submitButton.disabled = isLoading;
  if (resetButton) resetButton.disabled = isLoading;
  if (usernameInput) usernameInput.disabled = isLoading;
  if (passwordInput) passwordInput.disabled = isLoading;
}

function accountRequestErrorMessage(message = "") {
  if (message.includes("SUPABASE_SERVICE_ROLE_KEY")) {
    return "Account requests need one more setup step: add SUPABASE_SERVICE_ROLE_KEY to Netlify environment variables.";
  }
  if (message.includes("RESEND_API_KEY")) {
    return "Account request emails need one more setup step: add RESEND_API_KEY to Netlify environment variables.";
  }
  if (message.includes("Missing server environment variables")) {
    return "Account requests are not fully set up yet. Check the server environment variables in Netlify.";
  }
  return message || "Request could not be sent.";
}

function communicationErrorMessage(message = "") {
  if (message.includes("RESEND_API_KEY")) {
    return "Email sending needs RESEND_API_KEY in Netlify environment variables.";
  }
  if (message.includes("SUPABASE_SERVICE_ROLE_KEY")) {
    return "Email logging needs SUPABASE_SERVICE_ROLE_KEY in Netlify environment variables.";
  }
  if (message.includes("Sign in")) {
    return "Sign in as a hiring-team user before sending email.";
  }
  return message || "Email could not be sent.";
}

function replaceCommunication(record) {
  const normalized = normalizeCommunication(record);
  const index = state.communications.findIndex((item) => item.id === normalized.id);
  if (index >= 0) state.communications[index] = normalized;
  else state.communications.unshift(normalized);
  state.communications = normalizeCommunications(state.communications);
  saveLocalCommunications(state.communications);
  return normalized;
}

async function postCommunication(record) {
  const response = await fetch("/.netlify/functions/send-communication", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(state.session?.accessToken ? { Authorization: `Bearer ${state.session.accessToken}` } : {})
    },
    body: JSON.stringify(record)
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(result.error || "Email could not be sent.");
    error.record = result.record;
    throw error;
  }
  return result;
}

async function sendCommunicationRecord(record) {
  const pending = replaceCommunication({
    ...record,
    status: record.delay_minutes > 0 ? "queued" : "queued",
    delivery_status: "queued"
  });

  const isDemoRecord = pending.application_id.startsWith("app-");
  if (!hasSupabase || !state.session?.accessToken || isDemoRecord) {
    const localStatus = record.delay_minutes > 0 ? "queued" : "sent";
    return replaceCommunication({
      ...pending,
      status: localStatus,
      delivery_status: localStatus,
      sent_at: localStatus === "sent" ? new Date().toISOString() : pending.sent_at
    });
  }

  try {
    const result = await postCommunication(pending);
    return replaceCommunication(result.record || { ...pending, status: result.status, delivery_status: result.delivery_status });
  } catch (error) {
    return replaceCommunication({
      ...(error.record || pending),
      status: "failed",
      delivery_status: "failed",
      error_message: communicationErrorMessage(error.message)
    });
  }
}

async function runServerAutomationEvent(triggerEvent, application, details = {}) {
  try {
    const response = await fetch("/.netlify/functions/run-communication-automations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(state.session?.accessToken ? { Authorization: `Bearer ${state.session.accessToken}` } : {})
      },
      body: JSON.stringify({
        trigger_event: triggerEvent,
        application_id: application.id,
        details
      })
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) return null;
    return Array.isArray(result.records) ? result.records.map(normalizeCommunication) : [];
  } catch (error) {
    return null;
  }
}

function matchingAutomationRules(triggerEvent, application, details = {}) {
  return state.automationRules.filter((rule) => {
    if (rule.status !== "active") return false;
    if (rule.trigger_event !== triggerEvent) return false;
    if (rule.action_type !== "send_email") return false;
    if (triggerEvent === "candidate_stage_changed" && rule.pipeline_stage && rule.pipeline_stage !== application.status) {
      return false;
    }
    if (details.pipeline_stage && rule.pipeline_stage && rule.pipeline_stage !== details.pipeline_stage) {
      return false;
    }
    const template = communicationTemplateById(rule.template_id);
    return template && template.status === "active" && !template.archived_at;
  });
}

async function dispatchAutomationEvent(triggerEvent, application, details = {}) {
  const isDemoApplication = application.id.startsWith("app-");
  if (hasSupabase && !isDemoApplication) {
    const serverRecords = await runServerAutomationEvent(triggerEvent, application, details);
    if (serverRecords) {
      serverRecords.forEach(replaceCommunication);
      renderCandidateProfile();
      return serverRecords;
    }
    if (!state.session?.accessToken) return [];
  }

  const rules = matchingAutomationRules(triggerEvent, application, details);
  if (!rules.length) return [];

  const sentRecords = [];
  for (const rule of rules) {
    const template = communicationTemplateById(rule.template_id);
    const sender = senderAccountById(rule.sender_account_id);
    const context = communicationContext(application, {
      ...details,
      sender,
      sender_email: rule.sender_email || sender.email,
      reply_to: rule.reply_to || sender.reply_to
    });
    const now = new Date();
    const sendAfter = new Date(now.getTime() + Number(rule.delay_minutes || 0) * 60 * 1000);
    const record = normalizeCommunication({
      id: newClientId("comm"),
      application_id: application.id,
      job_id: application.job_id,
      candidate_name: application.full_name,
      candidate_email: application.email,
      template_id: template.id,
      automation_rule_id: rule.id,
      trigger_event: triggerEvent,
      direction: "outbound",
      send_type: "automated",
      subject: renderTemplateString(template.subject, context),
      body: renderTemplateString(template.body, context),
      sender_email: rule.sender_email || sender.email,
      reply_to: rule.reply_to || sender.reply_to,
      status: "queued",
      delivery_status: "queued",
      queued_at: now.toISOString(),
      send_after: sendAfter.toISOString(),
      created_at: now.toISOString()
    });
    record.delay_minutes = Number(rule.delay_minutes || 0);
    sentRecords.push(await sendCommunicationRecord(record));
  }

  renderCandidateProfile();
  return sentRecords;
}

async function handleCommunicationTemplateSubmit(event) {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget));
  const template = normalizeCommunicationTemplate({
    id: data.template_id || newClientId("tmpl"),
    name: data.name,
    category: data.category,
    template_type: data.template_type,
    status: data.status,
    subject: data.subject,
    body: data.body,
    archived_at: ""
  });

  const index = state.communicationTemplates.findIndex((item) => item.id === template.id);
  if (index >= 0) state.communicationTemplates[index] = template;
  else state.communicationTemplates.push(template);
  state.communicationTemplates = normalizeCommunicationTemplates(state.communicationTemplates);
  state.selectedTemplateId = template.id;
  saveLocalCommunicationTemplates(state.communicationTemplates);
  renderCommunicationSettings();

  try {
    if (hasSupabase && state.session?.accessToken) {
      let savedRows = [];
      try {
        savedRows = await supabaseUpsert("communication_templates", template, true);
      } catch (error) {
        const { template_type: _templateType, ...legacyTemplate } = template;
        savedRows = await supabaseUpsert("communication_templates", legacyTemplate, true);
      }
      const [saved] = savedRows;
      if (saved) {
        state.communicationTemplates = normalizeCommunicationTemplates(
          state.communicationTemplates.map((item) => (item.id === template.id ? { ...template, ...saved } : item))
        );
        saveLocalCommunicationTemplates(state.communicationTemplates);
        renderCommunicationSettings();
      }
      showMessage("#templateMessage", "Template saved.");
      return;
    }
    showMessage("#templateMessage", "Template saved for this preview.");
  } catch (error) {
    showMessage("#templateMessage", "Template saved locally. Supabase save needs admin access.");
  }
}

async function archiveSelectedTemplate() {
  const template = communicationTemplateById(state.selectedTemplateId);
  if (!template) return;
  const archived = normalizeCommunicationTemplate({ ...template, archived_at: new Date().toISOString(), status: "inactive" });
  state.communicationTemplates = normalizeCommunicationTemplates(
    state.communicationTemplates.map((item) => (item.id === template.id ? archived : item))
  );
  state.selectedTemplateId = activeCommunicationTemplates()[0]?.id || "";
  saveLocalCommunicationTemplates(state.communicationTemplates);
  renderCommunicationSettings();

  try {
    if (hasSupabase && state.session?.accessToken) {
      await supabasePatch(
        "communication_templates",
        `id=eq.${encodeURIComponent(template.id)}`,
        { archived_at: archived.archived_at, status: "inactive" },
        true
      );
      showMessage("#templateMessage", "Template archived.");
    } else {
      showMessage("#templateMessage", "Template archived for this preview.");
    }
  } catch (error) {
    showMessage("#templateMessage", "Template archived locally. Supabase archive needs admin access.");
  }
}

async function deleteSelectedTemplate() {
  const template = communicationTemplateById(state.selectedTemplateId);
  if (!template) return;
  state.communicationTemplates = state.communicationTemplates.filter((item) => item.id !== template.id);
  state.selectedTemplateId = activeCommunicationTemplates()[0]?.id || "";
  saveLocalCommunicationTemplates(state.communicationTemplates);
  renderCommunicationSettings();

  try {
    if (hasSupabase && state.session?.accessToken) {
      await supabaseDelete("communication_templates", `id=eq.${encodeURIComponent(template.id)}`, true);
      showMessage("#templateMessage", "Template deleted.");
    } else {
      showMessage("#templateMessage", "Template deleted for this preview.");
    }
  } catch (error) {
    showMessage("#templateMessage", "Template deleted locally. Supabase delete needs admin access.");
  }
}

function duplicateSelectedTemplate() {
  const template = communicationTemplateById(state.selectedTemplateId);
  if (!template) return;
  const copy = normalizeCommunicationTemplate({
    ...template,
    id: newClientId("tmpl"),
    name: `Copy of ${template.name}`,
    archived_at: ""
  });
  state.communicationTemplates.push(copy);
  state.communicationTemplates = normalizeCommunicationTemplates(state.communicationTemplates);
  state.selectedTemplateId = copy.id;
  saveLocalCommunicationTemplates(state.communicationTemplates);
  renderCommunicationSettings();
  showMessage("#templateMessage", "Template duplicated.");
}

async function sendTemplateTestEmail() {
  const form = $("#communicationTemplateForm");
  const data = Object.fromEntries(new FormData(form));
  const to = String(data.test_email || state.profile.email || state.session?.email || "").trim();
  if (!to) {
    showMessage("#templateMessage", "Add a test email address first.");
    return;
  }

  const sender = senderAccountById(state.senderAccounts[0]?.id);
  const context = communicationContext(state.applications[0] || {}, {
    sender,
    sender_email: sender.email,
    reply_to: sender.reply_to,
    interview_date_time: "Tuesday, August 18 at 10:00 AM"
  });
  const record = {
    id: newClientId("comm"),
    mode: "test",
    to,
    candidate_email: to,
    candidate_name: profileDisplayName(),
    subject: renderTemplateString(data.subject, context),
    body: renderTemplateString(data.body, context),
    sender_email: sender.email,
    reply_to: sender.reply_to,
    template_id: data.template_id || "",
    trigger_event: "test_email",
    send_type: "test",
    status: "queued",
    delivery_status: "queued",
    delay_minutes: 0
  };

  try {
    const result = await postCommunication(record);
    showMessage("#templateMessage", result.message || "Test email sent.");
  } catch (error) {
    showMessage("#templateMessage", communicationErrorMessage(error.message));
  }
}

async function handleAutomationRuleSubmit(event) {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget));
  const rule = normalizeAutomationRule({
    id: data.rule_id || newClientId("rule"),
    name: data.name,
    trigger_event: data.trigger_event,
    pipeline_stage: data.pipeline_stage,
    template_id: data.template_id,
    sender_account_id: data.sender_account_id,
    sender_email: data.sender_email,
    reply_to: data.reply_to,
    delay_minutes: data.delay_minutes,
    status: data.status,
    action_type: "send_email",
    action_config: { actions: ["send_email"] }
  });

  const index = state.automationRules.findIndex((item) => item.id === rule.id);
  if (index >= 0) state.automationRules[index] = rule;
  else state.automationRules.push(rule);
  state.automationRules = normalizeAutomationRules(state.automationRules);
  state.selectedAutomationRuleId = rule.id;
  saveLocalAutomationRules(state.automationRules);
  renderCommunicationSettings();

  try {
    if (hasSupabase && state.session?.accessToken) {
      const [saved] = await supabaseUpsert("automation_rules", rule, true);
      if (saved) {
        state.automationRules = normalizeAutomationRules(
          state.automationRules.map((item) => (item.id === rule.id ? saved : item))
        );
        saveLocalAutomationRules(state.automationRules);
        renderCommunicationSettings();
      }
      showMessage("#automationRuleMessage", "Automation rule saved.");
      return;
    }
    showMessage("#automationRuleMessage", "Automation rule saved for this preview.");
  } catch (error) {
    showMessage("#automationRuleMessage", "Rule saved locally. Supabase save needs admin access.");
  }
}

function duplicateSelectedAutomationRule() {
  const rule = state.automationRules.find((item) => item.id === state.selectedAutomationRuleId);
  if (!rule) return;
  const copy = normalizeAutomationRule({
    ...rule,
    id: newClientId("rule"),
    name: `Copy of ${rule.name}`
  });
  state.automationRules.push(copy);
  state.automationRules = normalizeAutomationRules(state.automationRules);
  state.selectedAutomationRuleId = copy.id;
  saveLocalAutomationRules(state.automationRules);
  renderCommunicationSettings();
  showMessage("#automationRuleMessage", "Automation rule duplicated.");
}

async function deleteSelectedAutomationRule() {
  const rule = state.automationRules.find((item) => item.id === state.selectedAutomationRuleId);
  if (!rule) return;
  state.automationRules = state.automationRules.filter((item) => item.id !== rule.id);
  state.selectedAutomationRuleId = state.automationRules[0]?.id || "";
  saveLocalAutomationRules(state.automationRules);
  renderCommunicationSettings();

  try {
    if (hasSupabase && state.session?.accessToken) {
      await supabaseDelete("automation_rules", `id=eq.${encodeURIComponent(rule.id)}`, true);
      showMessage("#automationRuleMessage", "Automation rule deleted.");
    } else {
      showMessage("#automationRuleMessage", "Automation rule deleted for this preview.");
    }
  } catch (error) {
    showMessage("#automationRuleMessage", "Rule deleted locally. Supabase delete needs admin access.");
  }
}

async function handleManualCommunicationSubmit(event) {
  event.preventDefault();
  const application = applicationById(state.selectedCandidateId);
  if (!application) return;
  const data = Object.fromEntries(new FormData(event.currentTarget));
  const sender = senderAccountById(data.sender_account_id);
  const now = new Date().toISOString();
  const record = normalizeCommunication({
    id: newClientId("comm"),
    application_id: application.id,
    job_id: application.job_id,
    candidate_name: application.full_name,
    candidate_email: application.email,
    template_id: data.template_id,
    trigger_event: "manual_send",
    direction: "outbound",
    send_type: "manual",
    subject: data.subject,
    body: data.body,
    sender_email: sender.email,
    reply_to: data.reply_to || sender.reply_to,
    status: "queued",
    delivery_status: "queued",
    queued_at: now,
    send_after: now,
    created_at: now
  });
  record.delay_minutes = 0;

  const sent = await sendCommunicationRecord(record);
  await recordActivityEvent("manual_communication_sent", application, {
    subject: sent.subject,
    candidate_name: application.full_name,
    job_title: jobById(application.job_id)?.title || "General application"
  });
  renderCandidateProfile();
  showMessage(
    "#manualCommunicationMessage",
    sent.status === "failed" ? communicationErrorMessage(sent.error_message) : "Email recorded and sent."
  );
}

async function resendCommunication(id) {
  const original = state.communications.find((record) => record.id === id);
  const application = original ? applicationById(original.application_id) : null;
  if (!original || !application) return;

  const now = new Date().toISOString();
  const record = normalizeCommunication({
    ...original,
    id: newClientId("comm"),
    send_type: "manual_resend",
    trigger_event: "manual_resend",
    status: "queued",
    delivery_status: "queued",
    provider_message_id: "",
    error_message: "",
    queued_at: now,
    send_after: now,
    sent_at: "",
    created_at: now
  });
  record.delay_minutes = 0;
  await sendCommunicationRecord(record);
  await recordActivityEvent("manual_communication_resent", application, {
    subject: record.subject,
    candidate_name: application.full_name,
    job_title: jobById(application.job_id)?.title || "General application"
  });
  renderCandidateProfile();
}

function bindEvents() {
  BHCPageBuilderApp.setup();
  window.addEventListener("hashchange", activateHashView);
  $$(".tab").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.view === "hr" && state.session?.accessToken) {
        if (state.hrSection === "onboarding") state.hrSection = "home";
        state.jobCreateOpen = false;
        showView("hr");
        renderHrWorkspace();
        return;
      }
      if (button.dataset.view === "onboarding" && state.session?.accessToken) {
        state.hrSection = "onboarding";
        state.jobCreateOpen = false;
        showView("hr");
        renderHrWorkspace();
        return;
      }
      showView(button.dataset.view);
    });
  });

  $$("[data-go-view]").forEach((button) => {
    button.addEventListener("click", () => {
      showView(button.dataset.goView);
    });
  });

  $$('[data-applicant-choice]').forEach((button) => button.addEventListener("click", showApplicantChoice));
  $("#closeApplicantType").addEventListener("click", closeApplicantChoice);
  $("#applicantTypeOverlay").addEventListener("click", (event) => {
    if (event.target === event.currentTarget) closeApplicantChoice();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !$("#applicantTypeOverlay").hidden) closeApplicantChoice();
  });
  $("#chooseInternalApplicant").addEventListener("click", () => { closeApplicantChoice(); showView("internalApplicant"); });
  $("#chooseExternalApplicant").addEventListener("click", () => { closeApplicantChoice(); showApplicantAccount("signin"); });
  $("#internalApplicantForm").addEventListener("submit", handleInternalApplicantSignIn);
  $("#applicantAccountButton").addEventListener("click", () => state.applicantSession?.accessToken ? showApplicantAccount() : showApplicantChoice());
  $("#jobBoardAccountButton").addEventListener("click", () => state.applicantSession?.accessToken ? showApplicantAccount() : showApplicantChoice());
  $("#continueAsGuest").addEventListener("click", () => {
    state.selectedJobId = state.pendingApplicationJobId;
    state.pendingApplicationJobId = "";
    state.guestApplicationMode = true;
    state.jobDetailOpen = true;
    state.applicationOpen = true;
    showView("applicant");
    renderApplicantPortal();
    $("#applicationPanel").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  $("#myApplicationsButton").addEventListener("click", async () => {
    if (!state.applicantSession?.accessToken) return showApplicantChoice();
    await loadMyApplications();
    showView("myApplications");
  });
  $("#backToJobsFromApplications").addEventListener("click", () => showView("applicant"));
  $("#myApplicationsList").addEventListener("click", (event) => {
    const button = event.target.closest("[data-resume-draft]");
    if (button) openApplicationDraft(button.dataset.resumeDraft);
  });
  $("#saveApplicationDraft").addEventListener("click", saveApplicationDraft);
  $("#updateApplicationResume").addEventListener("click", () => {
    state.pendingApplicationJobId = state.selectedJobId;
    showApplicantAccount();
  });
  $("#showApplicantSignIn").addEventListener("click", () => {
    state.applicantAccountMode = "signin";
    renderApplicantAccount();
  });
  $("#showApplicantSignUp").addEventListener("click", () => {
    state.applicantAccountMode = "signup";
    renderApplicantAccount();
  });
  $("#applicantSignInForm").addEventListener("submit", handleApplicantSignIn);
  $("#applicantSignUpForm").addEventListener("submit", handleApplicantSignUp);
  $("#applicantProfileForm").addEventListener("submit", handleApplicantProfileSave);
  $("#applicantSignOut").addEventListener("click", handleApplicantSignOut);
  $("#returnToApplication").addEventListener("click", returnToPendingApplication);

  $$(".hr-menu-button").forEach((button) => {
    button.addEventListener("click", () => {
      state.hrSection = button.dataset.hrSection;
      if (state.hrSection !== "jobs") state.jobCreateOpen = false;
      $("#profileDropdown").hidden = true;
      $("#profileMenuButton").setAttribute("aria-expanded", "false");
      renderHrWorkspace();
    });
  });

  $("#activityUserFilter").addEventListener("change", (event) => {
    state.activityUserFilter = event.target.value;
    renderActivityPage();
  });

  $("#reportForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    state.reportType = data.report_type || "time_to_hire";
    state.reportDateMode = data.date_mode || "today";
    state.reportDate = data.report_date || todayIsoDate();
    renderReports();
  });

  $("#reportDateMode").addEventListener("change", (event) => {
    state.reportDateMode = event.target.value;
    renderReports();
  });

  $("#reportDate").addEventListener("change", (event) => {
    state.reportDate = event.target.value || todayIsoDate();
  });

  $("#hrHomeSection").addEventListener("click", (event) => {
    const button = event.target.closest("[data-home-section]");
    if (!button) return;
    state.hrSection = button.dataset.homeSection;
    if (state.hrSection === "settings") state.settingsSection = "communications";
    renderHrWorkspace();
  });

  $("#profileMenuButton").addEventListener("click", () => {
    const dropdown = $("#profileDropdown");
    const isOpening = dropdown.hidden;
    dropdown.hidden = !isOpening;
    $("#profileMenuButton").setAttribute("aria-expanded", String(isOpening));
  });

  $("#profileDropdown").addEventListener("click", (event) => {
    if (event.target.closest("#profileSignOutButton")) {
      signOutHrUser();
      return;
    }
    const button = event.target.closest("[data-profile-destination]");
    if (!button) return;
    state.hrSection = button.dataset.profileDestination;
    $("#profileDropdown").hidden = true;
    $("#profileMenuButton").setAttribute("aria-expanded", "false");
    renderHrWorkspace();
  });

  $("#hrJobSearch").addEventListener("input", (event) => {
    state.hrJobQuery = event.target.value;
    renderJobsTable();
  });

  $("#hrJobStatusFilter").addEventListener("change", (event) => {
    state.hrJobFilters.status = event.target.value;
    renderJobsTable();
  });

  $("#hrJobDepartmentFilter").addEventListener("change", (event) => {
    state.hrJobFilters.department = event.target.value;
    renderJobsTable();
  });

  $("#hrJobWorkTypeFilter").addEventListener("change", (event) => {
    state.hrJobFilters.workType = event.target.value;
    renderJobsTable();
  });

  $("#showJobCreate").addEventListener("click", () => {
    state.jobCreateOpen = true;
    state.jobCreateTab = "description";
    renderHrSubheader();
    renderJobsToolbar();
    renderJobCreateTabs();
    populateJobDepartmentControls();
    renderJobDraftPreview();
    $("#jobForm input[name='title']").focus();
  });

  $$(".job-create-tab").forEach((button) => {
    button.addEventListener("click", () => {
      state.jobCreateTab = button.dataset.jobCreateTab;
      renderJobCreateTabs();
    });
  });

  $("#showJobPreview").addEventListener("click", openJobPreview);

  $("#closeJobPreview").addEventListener("click", closeJobPreview);

  $("#jobPreviewPanel").addEventListener("click", (event) => {
    if (event.target === event.currentTarget) closeJobPreview();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !$("#jobPreviewPanel").hidden) {
      closeJobPreview();
    }
  });

  $("#cancelJobCreate").addEventListener("click", () => {
    state.jobCreateOpen = false;
    $("#jobPreviewPanel").hidden = true;
    renderHrSubheader();
    renderJobsToolbar();
  });

  $$("[data-settings-section]").forEach((button) => {
    button.addEventListener("click", () => {
      state.settingsSection = button.dataset.settingsSection;
      renderHrWorkspace();
    });
  });

  $("#communicationTemplateForm").addEventListener("submit", handleCommunicationTemplateSubmit);
  $("#communicationTemplateForm").addEventListener("input", renderTemplatePreview);
  $("#communicationTemplateForm").addEventListener("change", renderTemplatePreview);
  $("#templatesTable").addEventListener("click", (event) => {
    const button = event.target.closest("[data-select-template]");
    if (!button) return;
    state.selectedTemplateId = button.dataset.selectTemplate;
    renderCommunicationSettings();
  });
  $("#newTemplateButton").addEventListener("click", () => {
    state.selectedTemplateId = "";
    renderCommunicationSettings();
    $("#communicationTemplateForm input[name='name']").focus();
  });
  $("#duplicateTemplateButton").addEventListener("click", duplicateSelectedTemplate);
  $("#archiveTemplateButton").addEventListener("click", archiveSelectedTemplate);
  $("#deleteTemplateButton").addEventListener("click", deleteSelectedTemplate);
  $("#sendTemplateTestButton").addEventListener("click", sendTemplateTestEmail);
  $("#mergeFieldChips").addEventListener("click", (event) => {
    const button = event.target.closest("[data-merge-field]");
    if (!button) return;
    const textarea = $("#communicationTemplateForm textarea[name='body']");
    const token = `{{${button.dataset.mergeField}}}`;
    const start = textarea.selectionStart || textarea.value.length;
    const end = textarea.selectionEnd || textarea.value.length;
    textarea.value = `${textarea.value.slice(0, start)}${token}${textarea.value.slice(end)}`;
    textarea.focus();
    textarea.setSelectionRange(start + token.length, start + token.length);
    renderTemplatePreview();
  });

  $("#automationRuleForm").addEventListener("submit", handleAutomationRuleSubmit);
  $("#automationRuleForm").addEventListener("change", (event) => {
    if (event.target.name === "sender_account_id") {
      const account = senderAccountById(event.target.value);
      event.currentTarget.elements.sender_email.value = account.email;
      event.currentTarget.elements.reply_to.value = account.reply_to;
    }
  });
  $("#automationRulesTable").addEventListener("click", (event) => {
    const button = event.target.closest("[data-select-automation-rule]");
    if (!button) return;
    state.selectedAutomationRuleId = button.dataset.selectAutomationRule;
    renderCommunicationSettings();
  });
  $("#newAutomationRuleButton").addEventListener("click", () => {
    state.selectedAutomationRuleId = "";
    renderCommunicationSettings();
    $("#automationRuleForm input[name='name']").focus();
  });
  $("#duplicateAutomationRuleButton").addEventListener("click", duplicateSelectedAutomationRule);
  $("#deleteAutomationRuleButton").addEventListener("click", deleteSelectedAutomationRule);

  $("#jobSearch").addEventListener("input", (event) => {
    state.filters.query = event.target.value;
    resetApplicantDrilldown();
    renderApplicantPortal();
  });

  $("#departmentFilter").addEventListener("change", (event) => {
    state.filters.department = event.target.value;
    resetApplicantDrilldown();
    renderApplicantPortal();
  });

  $("#locationFilter").addEventListener("change", (event) => {
    state.filters.location = event.target.value;
    resetApplicantDrilldown();
    renderApplicantPortal();
  });

  $("#statusFilter").addEventListener("change", (event) => {
    state.filters.status = event.target.value;
    resetApplicantDrilldown();
    renderApplicantPortal();
  });

  $("#filtersToggle").addEventListener("click", () => {
    const panel = $("#jobFiltersPanel");
    const isOpening = panel.hidden;
    panel.hidden = !isOpening;
    $("#filtersToggle").setAttribute("aria-expanded", String(isOpening));
  });

  $("#resetFilters").addEventListener("click", () => {
    state.filters = { query: "", department: "All", location: "All", status: "All" };
    $("#jobSearch").value = "";
    populateFilters();
    resetApplicantDrilldown();
    renderApplicantPortal();
  });

  $("#departmentCards").addEventListener("click", (event) => {
    const button = event.target.closest("[data-department-card]");
    if (!button) return;
    state.filters.department = button.dataset.departmentCard;
    populateFilters();
    resetApplicantDrilldown();
    renderApplicantPortal();
  });

  $("#jobList").addEventListener("click", (event) => {
    const button = event.target.closest("[data-apply-job]");
    if (!button) return;
    state.selectedJobId = button.dataset.applyJob;
    state.jobDetailOpen = true;
    state.applicationOpen = false;
    renderApplicantPortal();
    $("#jobDetailPage").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  $("#applicationForm").addEventListener("submit", handleApplicationSubmit);
  $("#jobForm").addEventListener("input", renderJobDraftPreview);
  $("#jobForm").addEventListener("change", renderJobDraftPreview);
  $("#jobForm").addEventListener("submit", handleJobSubmit);
  $("#jobDepartmentSelect").addEventListener("change", (event) => {
    populateSubdepartmentControls(event.target.value);
    populateWorkflowControls();
    renderJobDraftPreview();
  });
  $("#jobWorkflowSelect").addEventListener("change", () => {
    renderJobWorkflowPreview();
    renderJobDraftPreview();
  });
  $("#departmentForm").addEventListener("submit", handleDepartmentSubmit);
  $("#departmentTree").addEventListener("submit", handleInlineDepartmentSubmit);
  $("#departmentTree").addEventListener("click", (event) => {
    const toggleButton = event.target.closest("[data-toggle-department]");
    if (toggleButton) {
      const departmentId = toggleButton.dataset.toggleDepartment;
      if (state.expandedDepartmentIds.has(departmentId)) state.expandedDepartmentIds.delete(departmentId);
      else state.expandedDepartmentIds.add(departmentId);
      renderDepartmentSettings();
      return;
    }

    const addButton = event.target.closest("[data-add-department]");
    if (addButton) {
      openInlineDepartmentAdd(addButton.dataset.addDepartment);
      return;
    }

    const cancelInlineButton = event.target.closest("[data-cancel-inline-department]");
    if (cancelInlineButton) {
      closeInlineDepartmentAdd();
      return;
    }

    const moveButton = event.target.closest("[data-move-department]");
    if (moveButton) {
      openDepartmentMovePrompt(moveButton.dataset.moveDepartment);
      return;
    }

    const deleteButton = event.target.closest("[data-delete-department]");
    if (deleteButton) {
      handleDepartmentDelete(deleteButton.dataset.deleteDepartment);
    }
  });
  $("#departmentTree").addEventListener("focusout", (event) => {
    if (!event.target.matches("[data-department-name]")) return;
    handleDepartmentRowSave(event.target.closest("[data-department-row]"));
  });
  $("#departmentTree").addEventListener("keydown", (event) => {
    if (!event.target.matches("[data-department-name]") || event.key !== "Enter") return;
    event.preventDefault();
    event.target.blur();
  });
  $("#departmentMoveForm").addEventListener("submit", handleDepartmentMoveSubmit);
  $("#cancelDepartmentMove").addEventListener("click", closeDepartmentMovePrompt);
  $("#boardSettingsForm").addEventListener("submit", handleBoardSettingsSubmit);
  $("#pipelineSettingsForm")?.addEventListener("submit", handlePipelineSettingsSubmit);
  $("#workflowSettingsForm").addEventListener("submit", handleWorkflowSubmit);
  $("#workflowDepartmentForm").addEventListener("submit", handleWorkflowDepartmentSubmit);
  $("#workflowDepartmentForm").addEventListener("change", (event) => {
    if (event.target.name === "allow_all" && event.target.checked) {
      $$("input[name='department_ids']", $("#workflowDepartmentForm")).forEach((input) => {
        input.checked = false;
      });
    }
    if (event.target.name === "department_ids" && event.target.checked) {
      $("#workflowDepartmentForm input[name='allow_all']").checked = false;
    }
  });
  $("#cancelWorkflowDepartmentPrompt").addEventListener("click", closeWorkflowDepartmentPrompt);
  $("#workflowTable").addEventListener("click", (event) => {
    const button = event.target.closest("[data-select-workflow]");
    if (!button) return;
    state.selectedWorkflowId = button.dataset.selectWorkflow;
    renderWorkflowSettings();
  });
  $("#newWorkflowButton").addEventListener("click", () => {
    state.selectedWorkflowId = "new-workflow";
    renderWorkflowSettings();
    $("#workflowSettingsForm input[name='name']").focus();
  });
  $("#duplicateWorkflowButton").addEventListener("click", duplicateSelectedWorkflow);
  $("#deleteWorkflowButton").addEventListener("click", deleteSelectedWorkflow);
  $("#profileForm").addEventListener("submit", handleProfileSubmit);
  $("#showApplicationButton").addEventListener("click", () => {
    if (!state.guestApplicationMode && (!state.applicantSession?.accessToken || !state.applicantProfile)) {
      state.pendingApplicationJobId = state.selectedJobId;
      showApplicantChoice();
      return;
    }
    if (!state.guestApplicationMode && !applicantProfileComplete()) {
      state.pendingApplicationJobId = state.selectedJobId;
      showApplicantAccount();
      showMessage("#applicantProfileMessage", "Complete your profile before applying.");
      return;
    }
    const job = state.jobs.find((item) => item.id === state.selectedJobId);
    const resumeRequirement = requirementForJob(job, "resume_requirement", "require_resume", "mandatory");
    if (!state.guestApplicationMode && isMandatoryRequirement(resumeRequirement) && !state.applicantProfile.resume_path) {
      state.pendingApplicationJobId = state.selectedJobId;
      showApplicantAccount();
      showMessage("#applicantProfileMessage", "Upload your resume before applying to this job.");
      return;
    }
    state.applicationOpen = true;
    renderApplicantPortal();
    $("#applicationPanel").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  $("#onboardingEmployeeSelect").addEventListener("change", (event) => {
    state.selectedOnboardingApplicationId = event.target.value;
    renderEmployeeOnboarding();
    renderHrOnboarding();
  });
  $("#onboardingUploadForm").addEventListener("submit", handleOnboardingUploadSubmit);
  $("#authForm").addEventListener("submit", handleAuthSubmit);
  $("#staffLoginForm").addEventListener("submit", handleStaffLogin);
  $("#staffPasswordForm").addEventListener("submit", handleStaffPassword);
  $("#staffProgramsForm").addEventListener("submit", handleStaffPrograms);
  $("#staffProgramGroups").addEventListener("change", (event) => {
    const key = event.target.dataset.staffProgramChoice;
    const programs = state.staffChoiceMap?.get(key);
    if (!programs) return;
    const openGroups = $$("#staffProgramGroups details").map((details) => details.open);
    const selected = new Set(state.staffSelectedPrograms);
    for (const program of programs) {
      if (event.target.checked) selected.add(program);
      else selected.delete(program);
    }
    state.staffSelectedPrograms = [...selected];
    renderStaffPrograms();
    $$("#staffProgramGroups details").forEach((details, index) => { details.open = openGroups[index]; });
  });
  $("#staffProgramsForm select[name='primary_program']").addEventListener("change", (event) => {
    state.staffPrimaryProgram = event.target.value;
  });
  $("#staffEditPrograms").addEventListener("click", () => showView("staffPrograms"));
  $("#staffSignOut").addEventListener("click", handleStaffSignOut);
  $("#resetPasswordButton").addEventListener("click", handlePasswordResetClick);
  $("#changePasswordForm").addEventListener("submit", handleChangePassword);
  $("#backToLoginFromReset").addEventListener("click", () => showView("login"));
  $("#requestAccountForm").addEventListener("submit", handleAccountRequestSubmit);
  $("#showRequestAccount").addEventListener("click", () => {
    const requestPanel = $("#requestAccountPanel");
    const isOpening = requestPanel.hidden;
    requestPanel.hidden = !isOpening;
    $("#showRequestAccount").textContent = isOpening
      ? "Hide account request"
      : "Request a Hiring Team Account";
    if (isOpening) {
      $("#requestAccountForm input[name='full_name']").focus();
    }
  });
  $("#continueToWorkspace").addEventListener("click", () => showView("hr"));
  $("#pipelineBoard").addEventListener("click", async (event) => {
    const button = event.target.closest("[data-candidate-action]");
    if (!button) return;
    const id = button.dataset.candidateAction;
    let nextStatus = null;
    let previousStatus = null;
    let movedApplication = null;
    state.applications = state.applications.map((application) => {
      if (application.id !== id) return application;
      const next =
        state.role === "hiring_manager"
          ? getManagerStage(application.status)
          : getNextStage(application.status);
      nextStatus = next;
      previousStatus = application.status;
      movedApplication = next
        ? {
            ...application,
            status: next,
            stage_history: [
              ...(Array.isArray(application.stage_history) ? application.stage_history : []),
              {
                stage: next,
                entered_at: new Date().toISOString(),
                actor_name: actorLabel()
              }
            ]
          }
        : application;
      return movedApplication;
    });
    renderHrWorkspace();
    if (hasSupabase && state.session?.accessToken && nextStatus && !id.startsWith("app-")) {
      await supabasePatch("applications", `id=eq.${encodeURIComponent(id)}`, { status: nextStatus }, true).catch(
        () => null
      );
    }
    if (nextStatus && movedApplication) {
      await recordActivityEvent("candidate_stage_changed", movedApplication, {
        previous_stage: previousStatus,
        new_stage: nextStatus
      });
      await dispatchAutomationEvent("candidate_stage_changed", movedApplication, {
        previous_stage: previousStatus,
        pipeline_stage: nextStatus
      });
      if (nextStatus === "hired") {
        await dispatchAutomationEvent("candidate_hired", movedApplication, {
          previous_stage: previousStatus,
          pipeline_stage: nextStatus
        });
      }
      renderHrWorkspace();
    }
  });

  $("#hrOnboardingSection").addEventListener("click", async (event) => {
    const candidateButton = event.target.closest("[data-onboarding-candidate]");
    if (candidateButton) {
      state.selectedOnboardingApplicationId = candidateButton.dataset.onboardingCandidate;
      renderHrOnboarding();
      renderEmployeeOnboarding();
      return;
    }

    const viewButton = event.target.closest("[data-view-onboarding-doc]");
    if (viewButton) {
      await renderOnboardingDocumentPreview(onboardingDocumentById(viewButton.dataset.viewOnboardingDoc));
      return;
    }

    const saveButton = event.target.closest("[data-save-onboarding-doc]");
    if (saveButton) {
      await saveOnboardingDocument(onboardingDocumentById(saveButton.dataset.saveOnboardingDoc));
      return;
    }

    const printButton = event.target.closest("[data-print-onboarding-doc]");
    if (printButton) {
      await printOnboardingDocument(onboardingDocumentById(printButton.dataset.printOnboardingDoc));
    }
  });

  $("#hrOnboardingSection").addEventListener("submit", async (event) => {
    if (event.target.closest("#onboardingHierarchyForm")) {
      await handleOnboardingHierarchySubmit(event);
    }
  });

  $("#candidatesTable").addEventListener("click", (event) => {
    const button = event.target.closest("[data-view-candidate]");
    if (!button) return;
    state.selectedCandidateId = button.dataset.viewCandidate;
    state.candidateProfileTab = "communications";
    state.communicationQuery = "";
    state.manualTemplateId = "";
    state.manualSubject = "";
    state.manualBody = "";
    renderHrWorkspace();
    $("#candidateProfilePanel").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  $("#candidateProfilePanel").addEventListener("click", async (event) => {
    const closeButton = event.target.closest("#closeCandidateProfile");
    if (closeButton) {
      state.selectedCandidateId = "";
      renderHrWorkspace();
      return;
    }

    const tabButton = event.target.closest("[data-candidate-tab]");
    if (tabButton) {
      state.candidateProfileTab = tabButton.dataset.candidateTab;
      renderCandidateProfile();
      syncRoleControls();
      return;
    }

    const resumeButton = event.target.closest("[data-download-resume]");
    if (resumeButton) {
      const application = applicationById(state.selectedCandidateId);
      try {
        await downloadApplicantResumeForHr(application);
      } catch (error) {
        window.alert(error.message || "Resume could not be downloaded.");
      }
      return;
    }

    const resendButton = event.target.closest("[data-resend-communication]");
    if (resendButton) {
      await resendCommunication(resendButton.dataset.resendCommunication);
    }
  });

  $("#candidateProfilePanel").addEventListener("change", (event) => {
    const application = applicationById(state.selectedCandidateId);
    if (!application) return;
    if (event.target.id === "manualTemplateSelect") {
      setManualMessageFromTemplate(application, event.target.value);
      renderCandidateProfile();
      syncRoleControls();
    }
    if (event.target.id === "manualSenderAccountSelect") {
      const account = senderAccountById(event.target.value);
      const form = $("#manualCommunicationForm");
      form.elements.reply_to.value = account.reply_to;
    }
  });

  $("#candidateProfilePanel").addEventListener("input", (event) => {
    if (event.target.id === "communicationSearch") {
      state.communicationQuery = event.target.value;
      const application = applicationById(state.selectedCandidateId);
      if (application) $("#communicationHistory").innerHTML = renderCommunicationHistory(application);
    }
    if (event.target.id === "manualCommunicationSubject") state.manualSubject = event.target.value;
    if (event.target.id === "manualCommunicationBody") state.manualBody = event.target.value;
  });

  $("#candidateProfilePanel").addEventListener("submit", (event) => {
    if (event.target.id === "manualCommunicationForm") handleManualCommunicationSubmit(event);
  });
}

async function handleProfileSubmit(event) {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget));
  const profile = normalizeProfile({
    ...state.profile,
    avatar_url: data.avatar_url,
    full_name: data.full_name,
    email: data.email,
    title: data.title,
    department: data.department
  });

  state.profile = profile;
  saveLocalProfile(profile);
  renderProfileMenu();
  renderProfileForm();

  try {
    if (hasSupabase && state.session?.accessToken && state.session?.userId) {
      const query = `id=eq.${encodeURIComponent(state.session.userId)}`;
      const payload = {
        full_name: profile.full_name,
        email: profile.email || null,
        title: profile.title || null,
        department: profile.department || null,
        avatar_url: profile.avatar_url || null
      };
      try {
        await supabasePatch("profiles", query, payload, true);
      } catch (error) {
        const { avatar_url: _avatarUrl, ...fallbackPayload } = payload;
        await supabasePatch("profiles", query, fallbackPayload, true);
      }
      showMessage("#profileMessage", "Profile saved.");
      return;
    }

    showMessage("#profileMessage", "Profile saved for this preview.");
  } catch (error) {
    showMessage("#profileMessage", "Profile saved locally. Supabase profile save needs your signed-in account.");
  }
}

function openInlineDepartmentAdd(departmentId) {
  const department = departmentById(departmentId);
  if (!department || department.status !== "active") return;

  const parentId = department.parent_id || department.id;
  state.addingDepartmentAnchorId = departmentId;
  state.addingDepartmentParentId = parentId;
  state.expandedDepartmentIds.add(parentId);
  renderDepartmentSettings();
  $("#departmentTree [data-inline-department-form] input[name='department_name']")?.focus();
}

function closeInlineDepartmentAdd() {
  state.addingDepartmentAnchorId = "";
  state.addingDepartmentParentId = "";
  renderDepartmentSettings();
}

async function createDepartmentRecord(name, parentId, messageSelector = "#departmentMessage") {
  const trimmedName = String(name || "").trim();
  const normalizedParentId = parentId || null;
  if (!trimmedName) return null;

  if (departmentDuplicateExists(trimmedName, normalizedParentId)) {
    showMessage(messageSelector, "That department already exists.");
    return null;
  }

  let department = {
    id: `dept-${Date.now()}`,
    name: trimmedName,
    parent_id: normalizedParentId,
    status: "active"
  };

  try {
    if (hasSupabase && state.session?.accessToken) {
      const [created] = await supabaseInsert(
        "departments",
        {
          name: department.name,
          parent_id: department.parent_id || null,
          status: department.status
        },
        true
      );
      if (created?.id) department = normalizeDepartment(created);
      showMessage(messageSelector, department.parent_id ? "Subdepartment created." : "Department created.");
    } else if (hasSupabase) {
      throw new Error("Missing admin session");
    } else {
      showMessage(messageSelector, "Department created for this preview.");
    }
  } catch (error) {
    showMessage(messageSelector, "Department created locally. Supabase save requires an admin account.");
  }

  state.departments = normalizeDepartments([...state.departments, department]);
  return department;
}

async function handleDepartmentSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const data = Object.fromEntries(new FormData(form));
  const department = await createDepartmentRecord(data.department_name, data.parent_id || null);
  if (!department) return;

  form.reset();
  refreshDepartmentDependentViews();
}

async function handleInlineDepartmentSubmit(event) {
  if (!event.target.matches("[data-inline-department-form]")) return;
  event.preventDefault();
  const form = event.target;
  const data = Object.fromEntries(new FormData(form));
  const parentId = data.parent_id || null;
  const department = await createDepartmentRecord(data.department_name, parentId);
  if (!department) return;

  if (parentId) state.expandedDepartmentIds.add(parentId);
  state.addingDepartmentAnchorId = "";
  state.addingDepartmentParentId = "";
  refreshDepartmentDependentViews();
}

function refreshDepartmentDependentViews() {
  state.departments = normalizeDepartments(state.departments);
  syncJobsWithDepartments();
  saveLocalDepartments(state.departments);
  populateFilters();
  renderApplicantPortal();
  renderMyApplications();
  renderHrWorkspace();
}

function departmentDuplicateExists(name, parentId, departmentId = "") {
  const normalizedName = name.toLowerCase();
  return activeDepartments().some(
    (department) =>
      department.id !== departmentId &&
      (department.parent_id || "") === (parentId || "") &&
      department.name.toLowerCase() === normalizedName
  );
}

async function handleDepartmentRowSave(row) {
  const departmentId = row?.dataset.departmentRow;
  const department = departmentById(departmentId);
  if (!department || department.status !== "active") return;

  const name = String(row.querySelector("[data-department-name]")?.value || "").trim();
  const parentControl = row.querySelector("[data-department-parent]");
  const parentId = parentControl ? parentControl.value || null : department.parent_id || null;
  if (name === department.name && (parentId || "") === (department.parent_id || "")) return;
  if (!name) {
    showMessage("#departmentMessage", "Department name is required.");
    return;
  }
  if (parentId === departmentId || descendantDepartmentIds(departmentId).has(parentId)) {
    showMessage("#departmentMessage", "A department cannot report to itself or one of its subdepartments.");
    return;
  }
  if (departmentDuplicateExists(name, parentId, departmentId)) {
    showMessage("#departmentMessage", "That department already exists under the selected parent.");
    return;
  }

  const updatedDepartment = normalizeDepartment({
    ...department,
    name,
    parent_id: parentId
  });
  state.departments = state.departments.map((item) =>
    item.id === departmentId ? updatedDepartment : item
  );
  refreshDepartmentDependentViews();

  try {
    if (hasSupabase && state.session?.accessToken) {
      await supabasePatch(
        "departments",
        `id=eq.${encodeURIComponent(departmentId)}`,
        {
          name: updatedDepartment.name,
          parent_id: updatedDepartment.parent_id || null,
          status: updatedDepartment.status
        },
        true
      );
      showMessage("#departmentMessage", "Department updated.");
    } else if (hasSupabase) {
      throw new Error("Missing admin session");
    } else {
      showMessage("#departmentMessage", "Department updated for this preview.");
    }
  } catch (error) {
    showMessage("#departmentMessage", "Department updated locally. Supabase save requires an admin account.");
  }
}

function openDepartmentMovePrompt(departmentId) {
  const department = departmentById(departmentId);
  const dialog = $("#departmentMoveDialog");
  const form = $("#departmentMoveForm");
  const select = $("#departmentMoveParentSelect");
  if (!department || !dialog || !form || !select) return;

  state.movingDepartmentId = departmentId;
  form.elements.department_id.value = departmentId;
  select.innerHTML = [
    `<option value="">Make parent department</option>`,
    ...departmentParentOptions(departmentId, department.parent_id || "").map(
      (parent) =>
        `<option value="${escapeAttribute(parent.id)}"${parent.id === department.parent_id ? " selected" : ""}>${escapeHtml(parent.name)}</option>`
    )
  ].join("");
  dialog.hidden = false;
}

function closeDepartmentMovePrompt() {
  state.movingDepartmentId = "";
  $("#departmentMoveDialog").hidden = true;
}

async function handleDepartmentMoveSubmit(event) {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget));
  const departmentId = data.department_id || state.movingDepartmentId;
  const department = departmentById(departmentId);
  const parentId = data.parent_id || null;
  if (!department) return;
  if ((department.parent_id || "") === (parentId || "")) {
    closeDepartmentMovePrompt();
    return;
  }
  if (parentId === departmentId || descendantDepartmentIds(departmentId).has(parentId)) {
    showMessage("#departmentMessage", "A department cannot move under itself or one of its subdepartments.");
    return;
  }
  if (departmentDuplicateExists(department.name, parentId, departmentId)) {
    showMessage("#departmentMessage", "That department already exists under the selected parent.");
    return;
  }

  const updatedDepartment = normalizeDepartment({ ...department, parent_id: parentId });
  state.departments = state.departments.map((item) => (item.id === departmentId ? updatedDepartment : item));
  if (!parentId) state.expandedDepartmentIds.delete(departmentId);
  if (parentId) state.expandedDepartmentIds.add(parentId);
  closeDepartmentMovePrompt();
  refreshDepartmentDependentViews();

  try {
    if (hasSupabase && state.session?.accessToken) {
      await supabasePatch(
        "departments",
        `id=eq.${encodeURIComponent(departmentId)}`,
        {
          parent_id: updatedDepartment.parent_id || null
        },
        true
      );
      showMessage("#departmentMessage", "Department moved.");
    } else if (hasSupabase) {
      throw new Error("Missing admin session");
    } else {
      showMessage("#departmentMessage", "Department moved for this preview.");
    }
  } catch (error) {
    showMessage("#departmentMessage", "Department moved locally. Supabase save requires an admin account.");
  }
}

async function handleDepartmentDelete(departmentId) {
  const department = departmentById(departmentId);
  if (!department || department.status !== "active") return;

  const descendantIds = descendantDepartmentIds(departmentId);
  state.expandedDepartmentIds.delete(departmentId);
  descendantIds.forEach((id) => state.expandedDepartmentIds.delete(id));
  if (
    state.addingDepartmentAnchorId === departmentId ||
    state.addingDepartmentParentId === departmentId ||
    descendantIds.has(state.addingDepartmentAnchorId) ||
    descendantIds.has(state.addingDepartmentParentId)
  ) {
    state.addingDepartmentAnchorId = "";
    state.addingDepartmentParentId = "";
  }
  state.departments = state.departments.filter(
    (item) => item.id !== departmentId && !descendantIds.has(item.id)
  );
  refreshDepartmentDependentViews();

  try {
    if (hasSupabase && state.session?.accessToken) {
      await supabaseDelete("departments", `id=eq.${encodeURIComponent(departmentId)}`, true);
      showMessage(
        "#departmentMessage",
        descendantIds.size ? "Department and subdepartments deleted." : "Department deleted."
      );
    } else if (hasSupabase) {
      throw new Error("Missing admin session");
    } else {
      showMessage(
        "#departmentMessage",
        descendantIds.size
          ? "Department and subdepartments deleted for this preview."
          : "Department deleted for this preview."
      );
    }
  } catch (error) {
    showMessage("#departmentMessage", "Department deleted locally. Supabase delete requires an admin account.");
  }
}

async function handleBoardSettingsSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const data = Object.fromEntries(new FormData(form));
  const settings = normalizeBoardSettings({
    id: "default",
    hero_image_url: data.hero_image_url,
    hero_eyebrow: data.hero_eyebrow,
    hero_title: data.hero_title,
    hero_subtitle: data.hero_subtitle,
    overlay_opacity: data.overlay_opacity
  });

  state.boardSettings = settings;
  saveLocalBoardSettings(settings);
  renderApplicantPortal();
  renderBoardSettingsForm();

  try {
    if (hasSupabase && state.session?.accessToken) {
      const [saved] = await supabaseUpsert(
        "job_board_settings",
        {
          id: "default",
          hero_image_url: settings.hero_image_url,
          hero_eyebrow: settings.hero_eyebrow,
          hero_title: settings.hero_title,
          hero_subtitle: settings.hero_subtitle,
          overlay_opacity: settings.overlay_opacity
        },
        true
      );
      if (saved) {
        state.boardSettings = normalizeBoardSettings(saved);
        saveLocalBoardSettings(state.boardSettings);
      }
      showMessage("#boardSettingsMessage", "Job board layout saved.");
      return;
    }

    showMessage("#boardSettingsMessage", "Preview updated. Supabase sign-in is needed to save live.");
  } catch (error) {
    showMessage("#boardSettingsMessage", "Preview updated. Supabase save requires an admin account.");
  }
}

async function handlePipelineSettingsSubmit(event) {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget));
  const settings = normalizePipelineSettings({
    id: "default",
    stages: pipelineStages.reduce(
      (labels, stage) => ({
        ...labels,
        [stage]: data[stage]
      }),
      {}
    )
  });

  state.pipelineSettings = settings;
  saveLocalPipelineSettings(settings);
  renderHrWorkspace();

  try {
    if (hasSupabase && state.session?.accessToken) {
      const [saved] = await supabaseUpsert(
        "pipeline_settings",
        {
          id: "default",
          stages: settings.stages
        },
        true
      );
      if (saved) {
        state.pipelineSettings = normalizePipelineSettings(saved);
        saveLocalPipelineSettings(state.pipelineSettings);
        renderHrWorkspace();
      }
      showMessage("#pipelineSettingsMessage", "Pipeline saved.");
      return;
    }

    showMessage("#pipelineSettingsMessage", "Preview updated. Supabase sign-in is needed to save live.");
  } catch (error) {
    showMessage("#pipelineSettingsMessage", "Preview updated. Supabase save requires an admin account.");
  }
}

async function handleWorkflowSubmit(event) {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget));
  const existingWorkflow = workflowById(data.workflow_id);
  const workflow = normalizeWorkflow({
    id: data.workflow_id || newClientId("workflow"),
    name: data.name,
    status: data.status,
    department_ids: existingWorkflow?.department_ids || [],
    stages: pipelineStages.reduce(
      (labels, stage) => ({
        ...labels,
        [stage]: data[stage]
      }),
      {}
    )
  });

  const index = state.workflows.findIndex((item) => item.id === workflow.id);
  if (index >= 0) state.workflows[index] = workflow;
  else state.workflows.push(workflow);
  state.workflows = normalizeWorkflows(state.workflows);
  state.selectedWorkflowId = workflow.id;
  saveLocalWorkflows(state.workflows);
  populateWorkflowControls();
  renderWorkflowSettings();
  renderJobsTable();

  try {
    if (hasSupabase && state.session?.accessToken) {
      const result = await persistWorkflow(workflow);
      const [saved] = result.rows;
      if (saved) {
        const savedWorkflow = {
          ...workflow,
          ...saved,
          department_ids: Array.isArray(saved.department_ids) ? saved.department_ids : workflow.department_ids
        };
        state.workflows = normalizeWorkflows(
          state.workflows.map((item) => (item.id === workflow.id ? savedWorkflow : item))
        );
        saveLocalWorkflows(state.workflows);
        populateWorkflowControls();
        renderWorkflowSettings();
        renderJobsTable();
      }
      showMessage(
        "#workflowSettingsMessage",
        result.supportsDepartmentAccess
          ? "Workflow saved."
          : "Workflow saved. Run the workflow access migration to save department access."
      );
      openWorkflowDepartmentPrompt(workflow.id);
      return;
    }

    showMessage("#workflowSettingsMessage", "Workflow saved for this preview.");
    openWorkflowDepartmentPrompt(workflow.id);
  } catch (error) {
    showMessage("#workflowSettingsMessage", "Workflow saved locally. Supabase save needs admin access.");
    openWorkflowDepartmentPrompt(workflow.id);
  }
}

async function handleWorkflowDepartmentSubmit(event) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const workflowId = String(data.get("workflow_id") || state.pendingWorkflowDepartmentId);
  const workflow = workflowById(workflowId);
  if (!workflow) return;

  const allowAll = data.get("allow_all") === "all";
  const selectedDepartmentIds = allowAll ? [] : data.getAll("department_ids").map(String);
  const updatedWorkflow = normalizeWorkflow({
    ...workflow,
    department_ids: selectedDepartmentIds
  });
  state.workflows = normalizeWorkflows(
    state.workflows.map((item) => (item.id === workflowId ? updatedWorkflow : item))
  );
  saveLocalWorkflows(state.workflows);
  closeWorkflowDepartmentPrompt();
  populateWorkflowControls();
  renderWorkflowSettings();
  renderJobsTable();

  try {
    const result = await saveWorkflowDepartmentAccess(updatedWorkflow);
    showMessage(
      "#workflowSettingsMessage",
      result?.supportsDepartmentAccess === false
        ? "Access saved locally. Run the workflow access migration to save it in Supabase."
        : "Workflow department access saved."
    );
  } catch (error) {
    showMessage("#workflowSettingsMessage", "Access saved locally. Run the workflow access migration to save it in Supabase.");
  }
}

function duplicateSelectedWorkflow() {
  const workflow = workflowById(state.selectedWorkflowId);
  if (!workflow) return;
  const copy = normalizeWorkflow({
    ...workflow,
    id: newClientId("workflow"),
    name: `Copy of ${workflow.name}`
  });
  state.workflows.push(copy);
  state.workflows = normalizeWorkflows(state.workflows);
  state.selectedWorkflowId = copy.id;
  saveLocalWorkflows(state.workflows);
  populateWorkflowControls();
  renderWorkflowSettings();
  showMessage("#workflowSettingsMessage", "Workflow duplicated.");
}

async function deleteSelectedWorkflow() {
  const workflow = workflowById(state.selectedWorkflowId);
  if (!workflow) return;
  if (state.workflows.length <= 1) {
    showMessage("#workflowSettingsMessage", "Keep at least one workflow available.");
    return;
  }

  const fallback = state.workflows.find((item) => item.id !== workflow.id) || defaultWorkflow();
  state.workflows = state.workflows.filter((item) => item.id !== workflow.id);
  state.jobs = state.jobs.map((job) => (job.workflow_id === workflow.id ? { ...job, workflow_id: fallback.id } : job));
  state.selectedWorkflowId = fallback.id;
  saveLocalWorkflows(state.workflows);
  populateWorkflowControls();
  renderWorkflowSettings();
  renderJobsTable();

  try {
    if (hasSupabase && state.session?.accessToken) {
      await supabaseDelete("workflows", `id=eq.${encodeURIComponent(workflow.id)}`, true);
      showMessage("#workflowSettingsMessage", "Workflow deleted.");
    } else {
      showMessage("#workflowSettingsMessage", "Workflow deleted for this preview.");
    }
  } catch (error) {
    showMessage("#workflowSettingsMessage", "Workflow deleted locally. Supabase delete needs admin access.");
  }
}

async function refreshHrDataAfterSignIn() {
  try {
    setConnection(true, "Loading HR data");
    await loadSupabaseData();
    populateFilters();
    renderApplicantPortal();
    renderHrWorkspace();
  } catch (error) {
    setConnection(true, "HR session limited");
    renderHrWorkspace();
  }
}

async function handlePasswordResetClick() {
  showMessage("#authMessage", `Change or recover your staff password in the Bright Harbor Staff Portal: ${STAFF_PORTAL_URL}`);
}

async function handleChangePassword(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const password = String(form.elements.password.value || "");
  const confirmation = String(form.elements.confirm_password.value || "");
  if (password.length < 8 || password !== confirmation) {
    showMessage("#changePasswordMessage", "Use at least 8 characters and make sure the passwords match.");
    return;
  }
  const temporaryPassword = Boolean(state.session?.accessToken && state.session.mustChangePassword);
  const accessToken = temporaryPassword ? state.session.accessToken : state.recoverySession?.accessToken;
  if (!accessToken) {
    showMessage("#changePasswordMessage", "This reset link is invalid or expired. Request a new email from the sign-in page.");
    return;
  }
  const button = form.querySelector("button[type='submit']");
  button.disabled = true;
  try {
    const response = await fetchWithTimeout(`${env.supabaseUrl}/auth/v1/user`, {
      method: "PUT",
      headers: { apikey: env.supabaseAnonKey, Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
      body: JSON.stringify(temporaryPassword ? { password, data: { must_change_password: false } } : { password })
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.msg || result.message || "Password could not be updated. Request a new reset link.");
    form.reset();
    if (temporaryPassword) {
      saveSession({ ...state.session, mustChangePassword: false });
      showView("hr");
      refreshHrDataAfterSignIn();
    } else {
      state.recoverySession = null;
      sessionStorage.removeItem("bhc-recovery-session");
      showView("login");
      showMessage("#authMessage", "Password updated. Sign in with your new password.");
    }
  } catch (error) {
    showMessage("#changePasswordMessage", error.message || "Password could not be updated.");
  } finally { button.disabled = false; }
}

async function handleAuthSubmit(event) {
  event.preventDefault();
  if (!hasSupabase) {
    showMessage("#authMessage", "Add Supabase environment values first.");
    return;
  }

  const formData = new FormData(event.currentTarget);
  const username = String(formData.get("username") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");
  if (!username || !password) return;

  setAuthLoading(true, "Checking your account...");
  showMessage("#authMessage", "Signing in...");

  try {
    const staffResponse = await fetchWithTimeout(`${env.staffingSupabaseUrl}/auth/v1/token?grant_type=password`, {
      method: "POST",
      headers: { apikey: env.staffingSupabaseAnonKey, "Content-Type": "application/json" },
      body: JSON.stringify({ email: username, password })
    });
    const staffResult = await staffResponse.json().catch(() => ({}));
    if (!staffResponse.ok) throw new Error("Check your Bright Harbor Staffing email and password.");
    if (await staffPasswordResetRequired(staffResult.access_token)) throw new Error(staffPortalResetMessage());
    const responseBody = await exchangeStaffCareersSession("hiring", staffResult.access_token);

    setAuthLoading(true, "Opening Hiring Team home...");
    saveSession({
      accessToken: responseBody.access_token,
      refreshToken: responseBody.refresh_token,
      userId: responseBody.user?.id || "",
      email: responseBody.user?.email || username,
      expiresAt: responseBody.expires_at || "",
      mustChangePassword: responseBody.user?.user_metadata?.must_change_password === true
    });
    saveApplicantSession(null);
    state.applicantProfile = null;
    renderApplicantAccount();
    state.hrSection = "home";
    state.jobCreateOpen = false;
    event.currentTarget.reset();
    setAuthLoading(false);
    renderAuthPanel();
    renderHrWorkspace();
    showView("hr");
    if (!state.session.mustChangePassword) refreshHrDataAfterSignIn();
  } catch (error) {
    const message = error?.name === "AbortError"
      ? "Sign-in is taking longer than expected. Please try again in a moment."
      : error.message || "Unable to sign in right now. Please check your connection and try again.";
    showMessage("#authMessage", message);
    setAuthLoading(false);
  }
}

async function handleAccountRequestSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const submitButton = $("button[type='submit']", form);
  const data = Object.fromEntries(new FormData(form));

  submitButton.disabled = true;
  showMessage("#requestAccountMessage", "Sending request...");

  try {
    const response = await fetch("/.netlify/functions/request-account", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        full_name: data.full_name?.trim(),
        email: data.email?.trim(),
        requested_role: data.requested_role,
        department: data.department?.trim(),
        message: data.message?.trim()
      })
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(result.error || "Request could not be sent.");
    }

    form.reset();
    showMessage("#requestAccountMessage", result.message || "Request sent to HR.");
  } catch (error) {
    showMessage("#requestAccountMessage", accountRequestErrorMessage(error.message));
  } finally {
    submitButton.disabled = false;
  }
}

async function handleApplicationSubmit(event) {
  event.preventDefault();
  const selectedJob = state.jobs.find((job) => job.id === state.selectedJobId);
  if (!selectedJob) return;
  if (state.guestApplicationMode) return handleGuestApplicationSubmit(event, selectedJob);
  if (!state.applicantSession?.accessToken || !state.applicantProfile) {
    state.pendingApplicationJobId = selectedJob.id;
    showApplicantChoice();
    return;
  }
  if (!applicantProfileComplete()) {
    state.pendingApplicationJobId = selectedJob.id;
    showApplicantAccount();
    showMessage("#applicantProfileMessage", "Complete your profile before applying.");
    return;
  }
  const resumeRequirement = requirementForJob(selectedJob, "resume_requirement", "require_resume", "mandatory");
  if (isMandatoryRequirement(resumeRequirement) && !state.applicantProfile.resume_path) {
    state.pendingApplicationJobId = selectedJob.id;
    showApplicantAccount();
    showMessage("#applicantProfileMessage", "Upload your resume before applying to this job.");
    return;
  }

  const data = Object.fromEntries(new FormData(event.currentTarget));
  const profile = state.applicantProfile;
  const application = {
    id: `app-${Date.now()}`,
    job_id: selectedJob.id,
    applicant_id: state.applicantSession.userId,
    full_name: applicantFullName(),
    email: profile.email,
    phone: profile.phone,
    geographical_area: profile.geographical_area,
    resume_url: isVisibleRequirement(resumeRequirement) && profile.resume_path
      ? `${applicantResumeBucket}/${profile.resume_path}`
      : null,
    resume_file_name: isVisibleRequirement(resumeRequirement) ? profile.resume_file_name || null : null,
    candidate_summary_response: String(data.candidate_summary_response || "").trim(),
    cover_note: String(data.cover_note || "").trim(),
    custom_question_response: String(data.custom_question_response || "").trim(),
    status: "new",
    source: "Career site",
    score: null,
    applied_at: new Date().toISOString().slice(0, 10),
    recruiter: "Unassigned"
  };

  const submitButton = event.currentTarget.querySelector("button[type='submit']");
  submitButton.disabled = true;
  try {
    const payload = {
      job_id: application.job_id,
      applicant_id: application.applicant_id,
      full_name: application.full_name,
      email: application.email,
      phone: application.phone,
      geographical_area: application.geographical_area,
      resume_url: application.resume_url,
      resume_file_name: application.resume_file_name,
      cover_note: application.cover_note,
      status: "new",
      source: application.source,
      application_answers: {
        ...(application.candidate_summary_response ? { "Candidate summary": application.candidate_summary_response } : {}),
        ...(selectedJob.application_question && application.custom_question_response
          ? { [selectedJob.application_question]: application.custom_question_response }
          : {})
      }
    };
    const response = await fetch(`${env.supabaseUrl}/rest/v1/applications`, {
      method: "POST",
      headers: { ...applicantHeaders(), Prefer: "return=representation" },
      body: JSON.stringify(payload)
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(result.code === "23505"
        ? "You have already applied to this job."
        : result.message || "Application could not be submitted.");
    }
    const [created] = result;
    if (created?.id) application.id = created.id;
    state.applications.unshift(application);
    state.applicantApplications.unshift({ id: application.id, job_id: application.job_id, status: "new", applied_at: new Date().toISOString() });
    renderMyApplications();
    const existingDraft = state.applicationDrafts.find((draft) => draft.job_id === application.job_id);
    if (existingDraft) {
      await fetch(`${env.supabaseUrl}/rest/v1/application_drafts?id=eq.${encodeURIComponent(existingDraft.id)}`, {
        method: "DELETE", headers: applicantHeaders("")
      }).catch(() => null);
      state.applicationDrafts = state.applicationDrafts.filter((draft) => draft.id !== existingDraft.id);
    }
    event.currentTarget.reset();
    showMessage("#applicationMessage", "Application submitted.");
    await recordActivityEvent("candidate_applied", application, {
      actor_name: application.full_name,
      actor_role: "Applicant",
      candidate_name: application.full_name,
      job_title: selectedJob.title
    }).catch(() => null);
    await dispatchAutomationEvent("candidate_applies", application).catch(() => null);
    renderHrWorkspace();
  } catch (error) {
    showMessage("#applicationMessage", error.message || "Application could not be submitted.");
  } finally {
    submitButton.disabled = false;
  }
}

async function handleGuestApplicationSubmit(event, selectedJob) {
  const form = event.currentTarget;
  const data = Object.fromEntries(new FormData(form));
  const email = String(data.email || "").trim().toLowerCase();
  if (!form.elements.email.validity.valid || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showMessage("#applicationMessage", "Enter a valid email address.");
    return;
  }
  const resumeRequirement = requirementForJob(selectedJob, "resume_requirement", "require_resume", "mandatory");
  const file = form.elements.guest_resume.files?.[0];
  if (isMandatoryRequirement(resumeRequirement) && !file) {
    showMessage("#applicationMessage", "Upload your resume to apply for this job.");
    return;
  }
  const button = form.querySelector("button[type='submit']");
  button.disabled = true;
  try {
    let resumeUrl = null;
    if (file) {
      const extension = file.name.split(".").pop().toLowerCase();
      if (!applicantResumeTypes[extension] || !file.size || file.size > 10 * 1024 * 1024 || (file.type && file.type !== applicantResumeTypes[extension] && file.type !== "application/octet-stream")) {
        throw new Error("Choose a PNG, JPEG, DOC, DOCX, or PDF resume under 10 MB.");
      }
      const path = `guest/${crypto.randomUUID()}.${extension}`;
      const upload = await fetch(`${env.supabaseUrl}/storage/v1/object/guest-application-resumes/${path}`, {
        method: "POST",
        headers: { apikey: env.supabaseAnonKey, Authorization: `Bearer ${env.supabaseAnonKey}`, "Content-Type": file.type },
        body: file
      });
      if (!upload.ok) throw new Error("Resume upload failed. Please try again.");
      resumeUrl = `guest-application-resumes/${path}`;
    }
    const payload = {
      job_id: selectedJob.id, applicant_id: null, full_name: String(data.full_name || "").trim(),
      email, phone: String(data.phone || "").trim(), geographical_area: String(data.geographical_area || "").trim(),
      resume_url: resumeUrl, resume_file_name: file?.name || null,
      cover_note: String(data.cover_note || "").trim(), status: "new", source: "Career site guest",
      application_answers: {
        ...(data.candidate_summary_response ? { "Candidate summary": String(data.candidate_summary_response).trim() } : {}),
        ...(selectedJob.application_question && data.custom_question_response ? { [selectedJob.application_question]: String(data.custom_question_response).trim() } : {})
      }
    };
    const response = await fetch(`${env.supabaseUrl}/rest/v1/applications`, {
      method: "POST", headers: { apikey: env.supabaseAnonKey, Authorization: `Bearer ${env.supabaseAnonKey}`, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify(payload)
    });
    if (!response.ok) throw new Error("Application could not be submitted. Please try again.");
    form.reset();
    state.guestApplicationMode = false;
    showMessage("#applicationMessage", "Application submitted. Create an account to save future applications.");
  } catch (error) { showMessage("#applicationMessage", error.message); }
  finally { button.disabled = false; }
}

async function handleJobSubmit(event) {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget));
  const department = getDepartmentById(data.department_id);
  const subdepartment = getDepartmentById(data.subdepartment_id);
  const workflow = workflowById(data.workflow_id) || defaultWorkflow(data.department_id);
  const [salaryMin, salaryMax] = normalizeSalaryValues(numberOrNull(data.salary_min), numberOrNull(data.salary_max));
  const jobDescription = String(data.job_description || "").trim();
  const seoKeywords = parseKeywords(data.seo_keywords);
  const job = {
    id: `job-${Date.now()}`,
    title: data.title.trim(),
    department_id: department?.id || "",
    subdepartment_id: subdepartment?.id || "",
    department: department?.name || "General",
    subdepartment: subdepartment?.name || "",
    location: data.location.trim(),
    work_type: data.work_type,
    status: normalizeJobStatus(data.status),
    hiring_manager: data.hiring_manager.trim(),
    workflow_id: workflow.id,
    recruiter_name: String(data.recruiter_name || "").trim(),
    review_lead: String(data.review_lead || "").trim(),
    team_members: String(data.team_members || "").trim(),
    application_summary: String(data.application_summary || "").trim(),
    summary_requirement: normalizeRequirement(data.summary_requirement, "optional"),
    resume_requirement: normalizeRequirement(data.resume_requirement, "mandatory"),
    cover_letter_requirement: normalizeRequirement(data.cover_letter_requirement, "optional"),
    phone_requirement: normalizeRequirement(data.phone_requirement, "mandatory"),
    custom_question_requirement: normalizeRequirement(data.custom_question_requirement, "mandatory"),
    require_resume: isMandatoryRequirement(data.resume_requirement),
    require_cover_letter: isMandatoryRequirement(data.cover_letter_requirement),
    require_phone: isMandatoryRequirement(data.phone_requirement),
    application_question: String(data.application_question || "").trim(),
    summary: summarizeText(jobDescription) || "Details will be shared during screening.",
    salary_min: salaryMin,
    salary_max: salaryMax,
    salary_range: buildSalaryRange(salaryMin, salaryMax),
    job_description: jobDescription,
    requirements: String(data.requirements || "").trim(),
    benefits: String(data.benefits || "").trim(),
    seo_title: String(data.seo_title || "").trim(),
    seo_description: String(data.seo_description || "").trim(),
    seo_keywords: seoKeywords,
    review_days: 5,
    remote: data.location.toLowerCase().includes("remote") || data.location.toLowerCase().includes("hybrid"),
    skills: seoKeywords.length ? seoKeywords.slice(0, 6) : ["Role fit", "Team communication", "Execution"],
    applicants: 0,
    interviews: 0,
    posted_at: new Date().toISOString().slice(0, 10)
  };

  try {
    if (hasSupabase && state.session?.accessToken) {
      const baseJobPayload = {
        title: job.title,
        department: job.department,
        location: job.location,
        work_type: job.work_type,
        status: job.status,
        hiring_manager: job.hiring_manager,
        summary: job.summary,
        salary_range: job.salary_range,
        review_days: job.review_days,
        remote: job.remote,
        skills: job.skills
      };
      const expandedJobPayload = {
        ...baseJobPayload,
        workflow_id: job.workflow_id,
        recruiter_name: job.recruiter_name || null,
        review_lead: job.review_lead || null,
        team_members: job.team_members || null,
        application_summary: job.application_summary || null,
        summary_requirement: job.summary_requirement,
        resume_requirement: job.resume_requirement,
        cover_letter_requirement: job.cover_letter_requirement,
        phone_requirement: job.phone_requirement,
        custom_question_requirement: job.custom_question_requirement,
        require_resume: job.require_resume,
        require_cover_letter: job.require_cover_letter,
        require_phone: job.require_phone,
        application_question: job.application_question || null,
        salary_min: job.salary_min,
        salary_max: job.salary_max,
        job_description: job.job_description,
        requirements: job.requirements,
        benefits: job.benefits,
        seo_title: job.seo_title || null,
        seo_description: job.seo_description || null,
        seo_keywords: job.seo_keywords
      };
      const departmentJobPayload = {
        department_id: job.department_id || null,
        subdepartment_id: job.subdepartment_id || null,
        subdepartment: job.subdepartment || null
      };
      let createdJobs = [];
      try {
        createdJobs = await supabaseInsert(
          "jobs",
          {
            ...expandedJobPayload,
            ...departmentJobPayload
          },
          true
        );
      } catch (error) {
        try {
          createdJobs = await supabaseInsert(
            "jobs",
            {
              ...baseJobPayload,
              ...departmentJobPayload
            },
            true
          );
        } catch (fallbackError) {
          createdJobs = await supabaseInsert("jobs", baseJobPayload, true);
        }
      }
      const [created] = createdJobs;
      if (created?.id) job.id = created.id;
    } else if (hasSupabase) {
      throw new Error("Missing HR session");
    }
    state.jobs.unshift(job);
    if (job.status === "published") state.selectedJobId = job.id;
    state.jobCreateOpen = false;
    event.currentTarget.reset();
    populateJobDepartmentControls();
    showMessage("#jobFormMessage", "Job created.");
    populateFilters();
    renderApplicantPortal();
    renderHrWorkspace();
  } catch (error) {
    state.jobs.unshift(job);
    state.jobCreateOpen = false;
    showMessage("#jobFormMessage", "Created locally. HR writes need Supabase auth.");
    populateFilters();
    renderApplicantPortal();
    renderHrWorkspace();
  }
}

function staffViewForSession() {
  if (!state.staffSession?.accessToken) return "staffLogin";
  const metadata = state.staffSession.metadata || {};
  if (state.staffSession.passwordResetRequired) return "staffPassword";
  if (metadata.setup_required && !metadata.setup_completed_at) return "staffPrograms";
  return "staffHome";
}

function saveStaffAuthResult(result) {
  const user = result.user || {};
  saveStaffSession({
    accessToken: result.access_token || state.staffSession?.accessToken || "",
    refreshToken: result.refresh_token || state.staffSession?.refreshToken || "",
    userId: user.id || state.staffSession?.userId || "",
    email: user.email || state.staffSession?.email || "",
    metadata: user.user_metadata || state.staffSession?.metadata || {},
    appMetadata: user.app_metadata || state.staffSession?.appMetadata || {},
    passwordResetRequired: state.staffSession?.passwordResetRequired || false
  });
}

async function staffRequest(path, options = {}, allowRefresh = true) {
  const session = state.staffSession;
  const headers = {
    apikey: env.staffingSupabaseAnonKey,
    Authorization: `Bearer ${session?.accessToken || env.staffingSupabaseAnonKey}`,
    ...(options.body ? { "Content-Type": "application/json" } : {}),
    ...(options.headers || {})
  };
  let response = await fetch(`${env.staffingSupabaseUrl}${path}`, { ...options, headers });
  if (response.status === 401 && allowRefresh && session?.refreshToken) {
    const refresh = await fetch(`${env.staffingSupabaseUrl}/auth/v1/token?grant_type=refresh_token`, {
      method: "POST",
      headers: { apikey: env.staffingSupabaseAnonKey, "Content-Type": "application/json" },
      body: JSON.stringify({ refresh_token: session.refreshToken })
    });
    if (refresh.ok) {
      saveStaffAuthResult(await refresh.json());
      response = await staffRequest(path, options, false);
    }
  }
  return response;
}

async function refreshStaffUser() {
  if (!hasStaffingAuth || !state.staffSession?.accessToken) return;
  try {
    const response = await staffRequest("/auth/v1/user");
    if (!response.ok) { saveStaffSession(null); return; }
    saveStaffAuthResult({ user: await response.json() });
    state.staffSession.passwordResetRequired = await staffPasswordResetRequired(state.staffSession.accessToken);
    saveStaffSession(state.staffSession);
    if (state.staffSession.passwordResetRequired) {
      showView("staffPassword");
      return;
    }
    if (staffViewForSession() !== "staffPassword") await loadStaffProfile();
  } catch (error) {
    return;
  }
}

const staffDivisions = Array.isArray(window.BHC_STAFF_PROGRAMS) ? window.BHC_STAFF_PROGRAMS : [];
const knownStaffPrograms = new Set(staffDivisions.flatMap((division) => division.choices.flatMap((choice) => choice.programNames)));

function staffProgramLabel(program) {
  for (const division of staffDivisions) {
    for (const choice of division.choices) {
      if (choice.programNames[0] === program) return choice.label;
      for (const child of choice.children || []) if (child.programNames[0] === program) return child.label;
    }
  }
  return program;
}

function renderStaffPrograms() {
  const map = new Map();
  const selected = new Set(state.staffSelectedPrograms);
  $("#staffProgramGroups").innerHTML = staffDivisions.map((division, divisionIndex) => `
    <details>
      <summary>${escapeHtml(division.name)}</summary>
      <div class="staff-program-options">
        ${division.choices.map((choice, choiceIndex) => {
          const key = `${divisionIndex}-${choiceIndex}`;
          map.set(key, choice.programNames);
          const parent = `<label><input type="checkbox" data-staff-program-choice="${key}" ${choice.programNames.every((program) => selected.has(program)) ? "checked" : ""}><span>${escapeHtml(choice.label)}</span></label>`;
          const children = (choice.children || []).map((child, childIndex) => {
            const childKey = `${key}-${childIndex}`;
            map.set(childKey, child.programNames);
            return `<label class="is-child"><input type="checkbox" data-staff-program-choice="${childKey}" ${child.programNames.every((program) => selected.has(program)) ? "checked" : ""}><span>${escapeHtml(child.label)}</span></label>`;
          }).join("");
          return parent + children;
        }).join("")}
      </div>
    </details>
  `).join("");
  state.staffChoiceMap = map;
  const primarySelect = $("#staffProgramsForm select[name='primary_program']");
  if (!selected.has(state.staffPrimaryProgram)) state.staffPrimaryProgram = "";
  primarySelect.innerHTML = `<option value="">Select your primary program</option>` +
    [...selected].sort((a, b) => staffProgramLabel(a).localeCompare(staffProgramLabel(b)))
      .map((program) => `<option value="${escapeAttribute(program)}">${escapeHtml(staffProgramLabel(program))}</option>`).join("");
  primarySelect.value = state.staffPrimaryProgram;
}

async function loadStaffProfile() {
  const id = state.staffSession?.userId;
  if (!id) return;
  const userResponse = await staffRequest(`/rest/v1/users?select=role,full_name&id=eq.${encodeURIComponent(id)}`);
  if (!userResponse.ok) throw new Error("Staff profile could not be loaded.");
  const [user] = await userResponse.json();
  state.staffRole = user?.role || "employee";
  const name = user?.full_name || state.staffSession.metadata?.full_name || "";
  $("#staffProgramsForm input[name='full_name']").value = name;
  if (state.staffRole === "employee") {
    const profileResponse = await staffRequest(`/rest/v1/worker_profiles?select=program_name,program_names&user_id=eq.${encodeURIComponent(id)}`);
    if (!profileResponse.ok) throw new Error("Programs could not be loaded.");
    const [profile] = await profileResponse.json();
    state.staffSelectedPrograms = (profile?.program_names || []).filter((program) => knownStaffPrograms.has(program));
    state.staffPrimaryProgram = state.staffSelectedPrograms.includes(profile?.program_name) ? profile.program_name : "";
  } else {
    state.staffSelectedPrograms = (state.staffSession.metadata?.program_names || []).filter((program) => knownStaffPrograms.has(program));
    state.staffPrimaryProgram = "";
  }
  renderStaffPrograms();
  renderStaffHome();
}

function renderStaffHome() {
  $("#staffHomeEmail").textContent = state.staffSession?.email || "";
  $("#staffHomePrograms").textContent = state.staffSelectedPrograms.length
    ? `Programs: ${state.staffSelectedPrograms.map(staffProgramLabel).join(", ")}${state.staffPrimaryProgram ? ` · Primary: ${staffProgramLabel(state.staffPrimaryProgram)}` : ""}`
    : "No programs selected yet.";
  $("#staffEditPrograms").hidden = state.staffRole !== "employee";
}

async function handleStaffLogin(event) {
  event.preventDefault();
  if (!hasStaffingAuth) { showMessage("#staffLoginMessage", "Staff sign in is not configured yet."); return; }
  const form = event.currentTarget;
  const email = String(form.elements.email.value || "").trim().toLowerCase();
  const password = String(form.elements.password.value || "");
  const button = form.querySelector("button[type='submit']");
  button.disabled = true;
  try {
    const response = await fetch(`${env.staffingSupabaseUrl}/auth/v1/token?grant_type=password`, {
      method: "POST",
      headers: { apikey: env.staffingSupabaseAnonKey, "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.msg || result.message || "Sign in failed. Check your email and password.");
    if (await staffPasswordResetRequired(result.access_token)) {
      saveStaffAuthResult(result);
      state.staffSession.passwordResetRequired = true;
      saveStaffSession(state.staffSession);
      showView("staffPassword");
      return;
    }
    saveStaffAuthResult(result);
    state.staffSession.passwordResetRequired = false;
    saveStaffSession(state.staffSession);
    form.reset();
    if (staffViewForSession() !== "staffPassword") await loadStaffProfile();
    showView("staffLogin");
  } catch (error) {
    showMessage("#staffLoginMessage", error.message || "Sign in failed.");
  } finally { button.disabled = false; }
}

async function handleStaffPassword(event) {
  event.preventDefault();
  window.location.assign(STAFF_PORTAL_URL);
}

async function handleStaffPrograms(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const name = String(form.elements.full_name.value || "").trim();
  const primary = String(form.elements.primary_program.value || "");
  const selected = state.staffSelectedPrograms;
  if (name.length < 2 || !selected.length || !selected.includes(primary)) {
    showMessage("#staffProgramsMessage", "Enter your full name, select your programs, and choose one of them as your primary program.");
    return;
  }
  if (state.staffRole !== "employee") {
    showMessage("#staffProgramsMessage", "Use your Staffing account to update reviewer programs.");
    return;
  }
  const button = form.querySelector("button[type='submit']");
  button.disabled = true;
  try {
    const id = encodeURIComponent(state.staffSession.userId);
    const profileResponse = await staffRequest(`/rest/v1/worker_profiles?user_id=eq.${id}`, {
      method: "PATCH",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify({ program_name: primary, program_names: selected })
    });
    const savedProfiles = await profileResponse.json().catch(() => []);
    if (!profileResponse.ok || !Array.isArray(savedProfiles) || savedProfiles.length !== 1) throw new Error("Programs could not be saved.");
    const userResponse = await staffRequest(`/rest/v1/users?id=eq.${id}`, {
      method: "PATCH",
      body: JSON.stringify({ full_name: name })
    });
    if (!userResponse.ok) throw new Error("Your name could not be saved.");
    const metadata = state.staffSession.metadata || {};
    const authResponse = await staffRequest("/auth/v1/user", {
      method: "PUT",
      body: JSON.stringify({ data: {
        full_name: name,
        program_name: primary,
        program_names: selected,
        setup_completed_at: metadata.setup_completed_at || new Date().toISOString()
      } })
    });
    const updatedUser = await authResponse.json().catch(() => ({}));
    if (!authResponse.ok) throw new Error(updatedUser.msg || updatedUser.message || "Account setup could not be completed.");
    saveStaffAuthResult({ user: updatedUser });
    state.staffPrimaryProgram = primary;
    renderStaffHome();
    if (state.staffPurpose === "applicant") await finishInternalApplicantSignIn();
    else showView("staffHome");
  } catch (error) {
    showMessage("#staffProgramsMessage", error.message || "Programs could not be saved.");
  } finally { button.disabled = false; }
}

function handleStaffSignOut() {
  if (state.staffSession?.accessToken) staffRequest("/auth/v1/logout", { method: "POST" }).catch(() => {});
  saveStaffSession(null);
  state.staffSelectedPrograms = [];
  state.staffPrimaryProgram = "";
  state.staffPurpose = "";
  showView("staffLogin");
}

function activateHashView() {
  const hash = location.hash.replace("#", "");
  if (["landing", "applicant", "account", "internalApplicant", "myApplications", "onboarding", "login", "resetPassword", "hr", "staffLogin", "staffPassword", "staffPrograms", "staffHome"].includes(hash)) {
    showView(hash, false);
    return;
  }

  showView("landing", false);
}

async function init() {
  bindEvents();
  renderHrWorkspace();
  await refreshCurrentUser();
  await refreshStaffUser();
  if (state.session?.mustChangePassword) {
    showView("resetPassword");
    return;
  }
  await refreshApplicantUser();
  renderApplicantAccount();
  await loadSupabaseData();
  populateFilters();
  renderApplicantPortal();
  renderMyApplications();
  renderHrWorkspace();
  activateHashView();
  if (state.currentView === "resetPassword" && !state.recoverySession?.accessToken) {
    showMessage("#changePasswordMessage", "This reset link is invalid or expired. Request a new email from the sign-in page.");
  }
}

init();
