import { LogIn, BookOpen, Video, PlayCircle, FileQuestion, FileText, MessageCircle, BarChart3, GraduationCap, Users, ClipboardCheck, TrendingUp } from "lucide-react";

export interface TutorialStep {
  title: string;
  description: string;
  screenshotAlt: string;
  screenshot?: string;
}

export interface TutorialDetailData {
  id: string;
  icon: any;
  title: string;
  description: string;
  duration: string;
  type: "video" | "interactive" | "guide";
  steps: TutorialStep[];
}

export const teacherTutorialDetails: Record<string, { ar: TutorialDetailData; en: TutorialDetailData }> = {
  "login": {
    ar: {
      id: "login",
      icon: LogIn,
      title: "كيفية تسجيل الدخول",
      description: "دليل مصور يوضح خطوات تسجيل الدخول إلى نظام إدارة التعلم والوصول إلى لوحة التحكم الخاصة بالمعلم.",
      duration: "5 دقائق",
      type: "guide",
      steps: [
        {
          title: "الوصول إلى صفحة تسجيل الدخول",
          description: "افتح متصفح الإنترنت وتوجه إلى موقع سلاسة Go الرسمي. ستظهر لك الصفحة الرئيسية حيث يمكنك الضغط على زر 'تسجيل الدخول' الموجود في أعلى الصفحة للانتقال إلى صفحة تسجيل الدخول.",
          screenshotAlt: "صفحة تسجيل الدخول الرئيسية",
          screenshot: "/screenshots/login-page.png"
        },
        {
          title: "إدخال بيانات الاعتماد",
          description: "أدخل البريد الإلكتروني المسجل في النظام في الحقل الأول، ثم أدخل كلمة المرور الخاصة بك في الحقل الثاني. تأكد من صحة البيانات المدخلة قبل المتابعة.",
          screenshotAlt: "حقول إدخال البيانات",
          screenshot: "/screenshots/login-credentials.png"
        },
        {
          title: "التحقق من الهوية",
          description: "في بعض الحالات، قد يُطلب منك إتمام خطوة تحقق إضافية مثل إدخال رمز مرسل إلى بريدك الإلكتروني أو هاتفك. هذه الخطوة لضمان أمان حسابك.",
          screenshotAlt: "شاشة التحقق من الهوية",
          screenshot: "/screenshots/identity-verification.png"
        },
        {
          title: "الوصول للوحة التحكم",
          description: "بعد تسجيل الدخول بنجاح، ستُنقل تلقائياً إلى لوحة التحكم الخاصة بالمعلم. هنا يمكنك رؤية نظرة عامة على دوراتك، الإشعارات الجديدة، وآخر النشاطات.",
          screenshotAlt: "لوحة تحكم المعلم",
          screenshot: "/screenshots/teacher-dashboard.png"
        },
        {
          title: "استعراض القائمة الرئيسية",
          description: "استكشف القائمة الجانبية للوصول إلى جميع الأقسام: الدورات، الفصول الافتراضية، الطلاب، التقارير، والإعدادات. كل قسم يحتوي على أدوات متخصصة لإدارة عملك التدريبي.",
          screenshotAlt: "القائمة الرئيسية",
          screenshot: "/screenshots/main-menu.png"
        }
      ]
    },
    en: {
      id: "login",
      icon: LogIn,
      title: "How to Log In",
      description: "Visual guide explaining the steps to log into the Learning Management System and access the teacher dashboard.",
      duration: "5 min",
      type: "guide",
      steps: [
        {
          title: "Access the login page",
          description: "Open your web browser and navigate to the official Salasah Go! website. You'll see the homepage where you can click the 'Login' button at the top of the page to go to the login screen.",
          screenshotAlt: "Main login page",
          screenshot: "/screenshots/login-page.png"
        },
        {
          title: "Enter your credentials",
          description: "Enter your registered email address in the first field, then enter your password in the second field. Make sure to verify your information before proceeding.",
          screenshotAlt: "Credential input fields",
          screenshot: "/screenshots/login-credentials.png"
        },
        {
          title: "Complete verification",
          description: "In some cases, you may be asked to complete an additional verification step such as entering a code sent to your email or phone. This step ensures the security of your account.",
          screenshotAlt: "Identity verification screen",
          screenshot: "/screenshots/identity-verification.png"
        },
        {
          title: "Access the dashboard",
          description: "After successfully logging in, you'll be automatically redirected to the teacher dashboard. Here you can see an overview of your courses, new notifications, and recent activities.",
          screenshotAlt: "Teacher dashboard",
          screenshot: "/screenshots/teacher-dashboard.png"
        },
        {
          title: "Navigate the main menu",
          description: "Explore the sidebar menu to access all sections: Courses, Virtual Classrooms, Students, Reports, and Settings. Each section contains specialized tools for managing your training work.",
          screenshotAlt: "Main navigation menu",
          screenshot: "/screenshots/main-menu.png"
        }
      ]
    }
  },
  "courses": {
    ar: {
      id: "courses",
      icon: BookOpen,
      title: "إنشاء الدورات التدريبية",
      description: "دليل تفاعلي شامل لإنشاء وإعداد الدورات التدريبية الجديدة وتنظيم المحتوى التعليمي.",
      duration: "10 دقائق",
      type: "interactive",
      steps: [
        {
          title: "إنشاء دورة جديدة",
          description: "من لوحة التحكم، انتقل إلى قسم 'الدورات' واضغط على زر 'إنشاء دورة جديدة'. ستفتح لك نافذة لإدخال المعلومات الأساسية للدورة مثل العنوان والفئة.",
          screenshotAlt: "نافذة إنشاء دورة جديدة",
          screenshot: "/screenshots/create-course.png"
        },
        {
          title: "إضافة وصف ومتطلبات الدورة",
          description: "اكتب وصفاً شاملاً للدورة يوضح أهدافها ومخرجاتها التعليمية. حدد المتطلبات المسبقة إن وجدت، والفئة المستهدفة من المتدربين.",
          screenshotAlt: "صفحة إعدادات الدورة",
          screenshot: "/screenshots/course-description.png"
        },
        {
          title: "تنظيم الوحدات والدروس",
          description: "قسّم محتوى الدورة إلى وحدات منطقية، ثم أضف الدروس داخل كل وحدة. يمكنك ترتيب الدروس بالسحب والإفلات لتحقيق التسلسل المطلوب.",
          screenshotAlt: "منظم الوحدات والدروس",
          screenshot: "/screenshots/organize-lessons.png"
        },
        {
          title: "رفع المواد التعليمية",
          description: "لكل درس، يمكنك رفع مواد تعليمية متنوعة: فيديوهات، ملفات PDF، عروض تقديمية، أو روابط خارجية. النظام يدعم ملفات حتى 100 ميجابايت.",
          screenshotAlt: "رفع المواد التعليمية",
          screenshot: "/screenshots/upload-materials.png"
        },
        {
          title: "ضبط إعدادات الدورة",
          description: "حدد إعدادات الدورة النهائية: تاريخ البدء والانتهاء، طريقة التسجيل، الحد الأقصى للمتدربين، وإعدادات الخصوصية. ثم انشر الدورة ليتمكن المتدربون من الوصول إليها.",
          screenshotAlt: "إعدادات الدورة",
          screenshot: "/screenshots/course-settings.png"
        }
      ]
    },
    en: {
      id: "courses",
      icon: BookOpen,
      title: "Creating Training Courses",
      description: "Comprehensive interactive guide for creating and setting up new training courses and organizing educational content.",
      duration: "10 min",
      type: "interactive",
      steps: [
        {
          title: "Create a new course",
          description: "From the dashboard, go to the 'Courses' section and click the 'Create New Course' button. A window will open for entering basic course information such as title and category.",
          screenshotAlt: "New course creation window",
          screenshot: "/screenshots/create-course.png"
        },
        {
          title: "Add course description and requirements",
          description: "Write a comprehensive course description explaining its objectives and learning outcomes. Specify prerequisites if any, and the target audience of trainees.",
          screenshotAlt: "Course settings page",
          screenshot: "/screenshots/course-description.png"
        },
        {
          title: "Organize units and lessons",
          description: "Divide the course content into logical units, then add lessons within each unit. You can arrange lessons by drag and drop to achieve the desired sequence.",
          screenshotAlt: "Units and lessons organizer",
          screenshot: "/screenshots/organize-lessons.png"
        },
        {
          title: "Upload training materials",
          description: "For each lesson, you can upload various learning materials: videos, PDF files, presentations, or external links. The system supports files up to 100MB.",
          screenshotAlt: "Uploading learning materials",
          screenshot: "/screenshots/upload-materials.png"
        },
        {
          title: "Configure course settings",
          description: "Set final course settings: start and end dates, enrollment method, maximum trainees, and privacy settings. Then publish the course so trainees can access it.",
          screenshotAlt: "Course settings",
          screenshot: "/screenshots/course-settings.png"
        }
      ]
    }
  },
  "virtual-classrooms": {
    ar: {
      id: "virtual-classrooms",
      icon: Video,
      title: "التعامل مع الفصول الافتراضية",
      description: "مقاطع مرئية توضح كيفية إنشاء وإدارة الفصول الافتراضية والجلسات المباشرة مع المتدربين.",
      duration: "8 دقائق",
      type: "video",
      steps: [
        {
          title: "جدولة فصل افتراضي جديد",
          description: "انتقل إلى قسم 'الفصول الافتراضية' واختر 'جدولة جلسة جديدة'. حدد التاريخ والوقت ومدة الجلسة، ثم اختر الدورة أو المجموعة المستهدفة.",
          screenshotAlt: "جدولة فصل افتراضي",
          screenshot: "/screenshots/virtual-classroom-schedule.png"
        },
        {
          title: "إعداد غرفة الاجتماع",
          description: "قبل بدء الجلسة، تأكد من إعداد الغرفة: اختر تخطيط العرض، فعّل أو عطّل الكاميرات والميكروفونات للمشاركين، وحدد صلاحيات المشاركة.",
          screenshotAlt: "إعدادات غرفة الاجتماع"
        },
        {
          title: "دعوة المشاركين",
          description: "أرسل دعوات للمتدربين عبر البريد الإلكتروني أو انسخ رابط الجلسة ووزعه. يمكنك أيضاً إضافة الجلسة للتقويم الخاص بالدورة ليصل إشعار تلقائي للمسجلين.",
          screenshotAlt: "إرسال الدعوات"
        },
        {
          title: "إدارة الجلسة المباشرة",
          description: "خلال الجلسة، تحكم في المشاركين: كتم الصوت، منح صلاحية التحدث، إدارة رفع اليد للأسئلة. استخدم الدردشة للتواصل الكتابي المتزامن.",
          screenshotAlt: "إدارة الجلسة المباشرة"
        },
        {
          title: "مشاركة الشاشة والعروض",
          description: "شارك شاشتك لعرض المحتوى التعليمي، أو استخدم السبورة البيضاء التفاعلية للشرح. يمكنك أيضاً تحميل عروض تقديمية مباشرة داخل الجلسة.",
          screenshotAlt: "مشاركة الشاشة"
        }
      ]
    },
    en: {
      id: "virtual-classrooms",
      icon: Video,
      title: "Managing Virtual Classrooms",
      description: "Video tutorials explaining how to create and manage virtual classrooms and live sessions with trainees.",
      duration: "8 min",
      type: "video",
      steps: [
        {
          title: "Schedule a new virtual classroom",
          description: "Go to the 'Virtual Classrooms' section and choose 'Schedule New Session'. Set the date, time, and duration of the session, then select the target course or group.",
          screenshotAlt: "Virtual classroom scheduling",
          screenshot: "/screenshots/virtual-classroom-schedule.png"
        },
        {
          title: "Set up the meeting room",
          description: "Before starting the session, make sure to set up the room: choose the display layout, enable or disable cameras and microphones for participants, and set sharing permissions.",
          screenshotAlt: "Meeting room settings"
        },
        {
          title: "Invite participants",
          description: "Send invitations to trainees via email or copy the session link and distribute it. You can also add the session to the course calendar for automatic notifications to registered users.",
          screenshotAlt: "Sending invitations"
        },
        {
          title: "Manage the live session",
          description: "During the session, control participants: mute audio, grant speaking permissions, manage raised hands for questions. Use chat for simultaneous written communication.",
          screenshotAlt: "Live session management"
        },
        {
          title: "Share screen and presentations",
          description: "Share your screen to display educational content, or use the interactive whiteboard for explanations. You can also upload presentations directly within the session.",
          screenshotAlt: "Screen sharing"
        }
      ]
    }
  },
  "training-start": {
    ar: {
      id: "training-start",
      icon: PlayCircle,
      title: "البدء بعملية التدريب",
      description: "دليل إرشادي لبدء عملية التدريب وتقديم المحتوى التعليمي بشكل فعال للمتدربين.",
      duration: "7 دقائق",
      type: "guide",
      steps: [
        {
          title: "فتح الدورة التدريبية",
          description: "من لوحة التحكم، اختر الدورة التي تريد تدريسها وادخل إليها. ستظهر لك نظرة عامة على المحتوى والمتدربين المسجلين والتقدم العام.",
          screenshotAlt: "صفحة الدورة"
        },
        {
          title: "عرض المحتوى التعليمي",
          description: "انتقل إلى الدرس المراد تقديمه واستعرض المحتوى المتاح. تأكد من جاهزية جميع الموارد: الفيديوهات، الملفات، والروابط قبل بدء الجلسة.",
          screenshotAlt: "عرض المحتوى"
        },
        {
          title: "التفاعل مع المتدربين",
          description: "استخدم أدوات التفاعل المتاحة: منتديات النقاش، الدردشة المباشرة، والتعليقات على المحتوى. شجع المتدربين على المشاركة وطرح الأسئلة.",
          screenshotAlt: "أدوات التفاعل"
        },
        {
          title: "متابعة تقدم المتدربين",
          description: "راقب تقدم كل متدرب من خلال لوحة التقارير. شاهد نسبة إكمال المحتوى، الدرجات، ومستوى المشاركة لكل فرد.",
          screenshotAlt: "لوحة التقدم"
        },
        {
          title: "تقديم الدعم والتوجيه",
          description: "قدم ملاحظات فردية للمتدربين، أجب على استفساراتهم، ووفر موارد إضافية للذين يحتاجون دعماً إضافياً لتحقيق أهداف التعلم.",
          screenshotAlt: "تقديم الدعم"
        }
      ]
    },
    en: {
      id: "training-start",
      icon: PlayCircle,
      title: "Starting the Training Process",
      description: "Step-by-step guide to starting the training process and delivering educational content effectively to trainees.",
      duration: "7 min",
      type: "guide",
      steps: [
        {
          title: "Open the training course",
          description: "From the dashboard, select the course you want to teach and enter it. You'll see an overview of the content, registered trainees, and overall progress.",
          screenshotAlt: "Course page"
        },
        {
          title: "Present educational content",
          description: "Navigate to the lesson you want to present and review the available content. Ensure all resources are ready: videos, files, and links before starting the session.",
          screenshotAlt: "Content display"
        },
        {
          title: "Interact with trainees",
          description: "Use available interaction tools: discussion forums, live chat, and comments on content. Encourage trainees to participate and ask questions.",
          screenshotAlt: "Interaction tools"
        },
        {
          title: "Monitor trainee progress",
          description: "Track each trainee's progress through the reports dashboard. View content completion percentage, grades, and engagement level for each individual.",
          screenshotAlt: "Progress dashboard"
        },
        {
          title: "Provide support and guidance",
          description: "Provide individual feedback to trainees, answer their inquiries, and offer additional resources for those who need extra support to achieve learning objectives.",
          screenshotAlt: "Providing support"
        }
      ]
    }
  },
  "tests": {
    ar: {
      id: "tests",
      icon: FileQuestion,
      title: "إنشاء الاختبارات والتقييمات",
      description: "دليل مفصل لإنشاء الاختبارات الإلكترونية بأنواعها المختلفة وتحديد معايير التقييم.",
      duration: "12 دقائق",
      type: "interactive",
      steps: [
        {
          title: "إنشاء اختبار جديد",
          description: "من قسم التقييمات، اختر 'إنشاء اختبار جديد'. حدد نوع الاختبار (تقييم ذاتي، اختبار محدد الوقت، أو اختبار نهائي) والدورة المرتبطة.",
          screenshotAlt: "إنشاء اختبار"
        },
        {
          title: "إضافة أسئلة متنوعة",
          description: "أضف أسئلة من أنواع مختلفة: اختيار من متعدد، صح وخطأ، أسئلة مقالية، مطابقة، أو ترتيب. كل نوع له إعداداته الخاصة للإجابات والدرجات.",
          screenshotAlt: "إضافة الأسئلة"
        },
        {
          title: "تحديد الدرجات والوقت",
          description: "حدد درجة كل سؤال ودرجة النجاح الإجمالية. إذا كان الاختبار محدد الوقت، حدد المدة الزمنية المسموحة لإنهاء الاختبار.",
          screenshotAlt: "إعدادات الدرجات"
        },
        {
          title: "ضبط إعدادات الاختبار",
          description: "اختر إعدادات الاختبار: السماح بمحاولات متعددة، عرض النتائج فوراً أو لاحقاً، ترتيب الأسئلة عشوائياً، ومنع الغش بقفل المتصفح.",
          screenshotAlt: "إعدادات الاختبار"
        },
        {
          title: "مراجعة ونشر الاختبار",
          description: "راجع جميع الأسئلة والإعدادات قبل النشر. يمكنك معاينة الاختبار كما سيظهر للمتدرب. بعد الرضا، انشر الاختبار ليصبح متاحاً.",
          screenshotAlt: "نشر الاختبار"
        }
      ]
    },
    en: {
      id: "tests",
      icon: FileQuestion,
      title: "Creating Tests and Assessments",
      description: "Detailed guide for creating electronic tests of various types and setting assessment criteria.",
      duration: "12 min",
      type: "interactive",
      steps: [
        {
          title: "Create a new test",
          description: "From the assessments section, choose 'Create New Test'. Select the test type (self-assessment, timed test, or final exam) and the associated course.",
          screenshotAlt: "Creating a test"
        },
        {
          title: "Add various question types",
          description: "Add questions of different types: multiple choice, true/false, essay questions, matching, or ordering. Each type has its own settings for answers and grades.",
          screenshotAlt: "Adding questions"
        },
        {
          title: "Set grades and time limits",
          description: "Determine the grade for each question and the overall passing grade. If the test is timed, set the allowed duration to complete the test.",
          screenshotAlt: "Grade settings"
        },
        {
          title: "Configure test settings",
          description: "Choose test settings: allow multiple attempts, show results immediately or later, randomize questions, and prevent cheating with browser lock.",
          screenshotAlt: "Test settings"
        },
        {
          title: "Review and publish the test",
          description: "Review all questions and settings before publishing. You can preview the test as it will appear to trainees. Once satisfied, publish the test to make it available.",
          screenshotAlt: "Publishing the test"
        }
      ]
    }
  },
  "assignments": {
    ar: {
      id: "assignments",
      icon: FileText,
      title: "إنشاء الواجبات والمهام",
      description: "دليل تفاعلي لإنشاء الواجبات والمهام المطلوبة من المتدربين وتحديد مواعيد التسليم.",
      duration: "6 دقائق",
      type: "interactive",
      steps: [
        {
          title: "إنشاء واجب جديد",
          description: "انتقل إلى الدورة المعنية واختر 'إضافة واجب جديد'. أدخل عنوان الواجب واربطه بالوحدة أو الدرس المناسب في هيكل الدورة.",
          screenshotAlt: "إنشاء واجب"
        },
        {
          title: "كتابة تعليمات الواجب",
          description: "اكتب تعليمات واضحة ومفصلة للواجب. حدد المطلوب بدقة، معايير التقييم، وأي موارد يجب الرجوع إليها. يمكنك استخدام التنسيق الغني للنص.",
          screenshotAlt: "تعليمات الواجب"
        },
        {
          title: "تحديد موعد التسليم",
          description: "اختر تاريخ ووقت التسليم النهائي. يمكنك تحديد فترة تسليم متأخر مع خصم درجات، أو رفض التسليم بعد الموعد تماماً.",
          screenshotAlt: "موعد التسليم"
        },
        {
          title: "إضافة ملفات مرفقة",
          description: "أرفق أي ملفات ضرورية للواجب: نماذج، قوالب، موارد مرجعية، أو أمثلة توضيحية. هذه الملفات ستكون متاحة للمتدربين للتحميل.",
          screenshotAlt: "الملفات المرفقة"
        },
        {
          title: "نشر الواجب للمتدربين",
          description: "بعد المراجعة، انشر الواجب ليظهر للمتدربين. سيتلقون إشعاراً بالواجب الجديد. يمكنك مراقبة التسليمات وتقييمها من لوحة المتابعة.",
          screenshotAlt: "نشر الواجب"
        }
      ]
    },
    en: {
      id: "assignments",
      icon: FileText,
      title: "Creating Assignments and Tasks",
      description: "Interactive guide for creating assignments and tasks required from trainees with submission deadlines.",
      duration: "6 min",
      type: "interactive",
      steps: [
        {
          title: "Create a new assignment",
          description: "Navigate to the relevant course and choose 'Add New Assignment'. Enter the assignment title and link it to the appropriate unit or lesson in the course structure.",
          screenshotAlt: "Creating assignment"
        },
        {
          title: "Write assignment instructions",
          description: "Write clear and detailed instructions for the assignment. Specify requirements precisely, assessment criteria, and any resources to reference. You can use rich text formatting.",
          screenshotAlt: "Assignment instructions"
        },
        {
          title: "Set submission deadline",
          description: "Choose the final submission date and time. You can set a late submission period with grade deduction, or reject submissions after the deadline entirely.",
          screenshotAlt: "Submission deadline"
        },
        {
          title: "Add attached files",
          description: "Attach any necessary files for the assignment: templates, forms, reference resources, or illustrative examples. These files will be available for trainees to download.",
          screenshotAlt: "Attached files"
        },
        {
          title: "Publish to trainees",
          description: "After review, publish the assignment for trainees to see. They will receive a notification about the new assignment. You can monitor submissions and evaluate them from the tracking dashboard.",
          screenshotAlt: "Publishing assignment"
        }
      ]
    }
  },
  "inquiries": {
    ar: {
      id: "inquiries",
      icon: MessageCircle,
      title: "الرد على استفسارات المتدربين",
      description: "مقاطع مرئية توضح كيفية إدارة التواصل والرد على أسئلة واستفسارات المتعلمين.",
      duration: "5 دقائق",
      type: "video",
      steps: [
        {
          title: "الوصول لصندوق الرسائل",
          description: "من القائمة الرئيسية، انتقل إلى قسم 'الرسائل' أو 'التواصل'. ستجد صندوق الوارد يحتوي على جميع الرسائل والاستفسارات من المتدربين مرتبة حسب التاريخ.",
          screenshotAlt: "صندوق الرسائل"
        },
        {
          title: "عرض الاستفسارات الجديدة",
          description: "الرسائل غير المقروءة ستظهر مميزة. اضغط على أي رسالة لعرض تفاصيلها الكاملة. يمكنك تصنيف الرسائل حسب الأولوية أو الموضوع لسهولة الإدارة.",
          screenshotAlt: "الاستفسارات الجديدة"
        },
        {
          title: "الرد على الأسئلة",
          description: "اكتب ردك في حقل الرد أسفل الرسالة. يمكنك إرفاق ملفات أو روابط مفيدة. الرد سيصل للمتدرب عبر إشعار في المنصة وبريده الإلكتروني.",
          screenshotAlt: "الرد على الأسئلة"
        },
        {
          title: "إنشاء إعلانات عامة",
          description: "لإرسال رسالة لجميع متدربي دورة معينة، استخدم خاصية 'الإعلانات'. اكتب الإعلان وسيصل لجميع المسجلين في الدورة فوراً.",
          screenshotAlt: "الإعلانات العامة"
        },
        {
          title: "إدارة منتديات النقاش",
          description: "راقب منتديات النقاش الخاصة بدوراتك. تفاعل مع المشاركات، أجب على الأسئلة العامة، وشجع النقاش البناء بين المتدربين.",
          screenshotAlt: "منتديات النقاش"
        }
      ]
    },
    en: {
      id: "inquiries",
      icon: MessageCircle,
      title: "Responding to Trainee Inquiries",
      description: "Video tutorials explaining how to manage communication and respond to learner questions and inquiries.",
      duration: "5 min",
      type: "video",
      steps: [
        {
          title: "Access the message inbox",
          description: "From the main menu, go to the 'Messages' or 'Communication' section. You'll find the inbox containing all messages and inquiries from trainees sorted by date.",
          screenshotAlt: "Message inbox"
        },
        {
          title: "View new inquiries",
          description: "Unread messages will appear highlighted. Click on any message to view its full details. You can categorize messages by priority or topic for easier management.",
          screenshotAlt: "New inquiries"
        },
        {
          title: "Reply to questions",
          description: "Write your reply in the response field below the message. You can attach files or useful links. The reply will reach the trainee via platform notification and their email.",
          screenshotAlt: "Replying to questions"
        },
        {
          title: "Create announcements",
          description: "To send a message to all trainees in a specific course, use the 'Announcements' feature. Write the announcement and it will reach all registered users immediately.",
          screenshotAlt: "General announcements"
        },
        {
          title: "Manage discussion forums",
          description: "Monitor discussion forums for your courses. Engage with posts, answer general questions, and encourage constructive discussion among trainees.",
          screenshotAlt: "Discussion forums"
        }
      ]
    }
  },
  "reports": {
    ar: {
      id: "reports",
      icon: BarChart3,
      title: "متابعة تقدم المتدربين والتقارير",
      description: "دليل شامل لمتابعة أداء المتدربين وإنشاء التقارير وتحليل نتائج التعلم.",
      duration: "8 دقائق",
      type: "guide",
      steps: [
        {
          title: "الوصول للوحة التقارير",
          description: "من لوحة التحكم، انتقل إلى قسم 'التقارير'. ستجد نظرة عامة على أداء جميع دوراتك مع رسوم بيانية توضيحية للإحصائيات الرئيسية.",
          screenshotAlt: "لوحة التقارير"
        },
        {
          title: "عرض إحصائيات التقدم",
          description: "اختر دورة معينة لعرض إحصائيات مفصلة: عدد المتدربين النشطين، نسبة إكمال المحتوى، متوسط الوقت المستغرق، ومستوى التفاعل العام.",
          screenshotAlt: "إحصائيات التقدم"
        },
        {
          title: "تحليل نتائج الاختبارات",
          description: "اطلع على نتائج الاختبارات بشكل فردي وجماعي. حلل الأسئلة الأكثر صعوبة، نسب النجاح، والمتوسطات لتحسين المحتوى التعليمي.",
          screenshotAlt: "تحليل الاختبارات"
        },
        {
          title: "تصدير التقارير",
          description: "صدّر التقارير بصيغ متعددة: PDF للمشاركة، Excel للتحليل المتقدم، أو CSV للاستيراد في أنظمة أخرى. حدد الفترة الزمنية والبيانات المطلوبة.",
          screenshotAlt: "تصدير التقارير"
        },
        {
          title: "تقييم الأداء العام",
          description: "استخدم مؤشرات الأداء الرئيسية لتقييم فعالية التدريب: معدل الإكمال، رضا المتدربين، وتحقيق أهداف التعلم. خطط لتحسينات بناءً على البيانات.",
          screenshotAlt: "تقييم الأداء"
        }
      ]
    },
    en: {
      id: "reports",
      icon: BarChart3,
      title: "Tracking Progress and Reports",
      description: "Comprehensive guide for monitoring trainee performance, creating reports, and analyzing learning outcomes.",
      duration: "8 min",
      type: "guide",
      steps: [
        {
          title: "Access the reports dashboard",
          description: "From the dashboard, go to the 'Reports' section. You'll find an overview of all your courses' performance with illustrative charts for key statistics.",
          screenshotAlt: "Reports dashboard"
        },
        {
          title: "View progress statistics",
          description: "Select a specific course to view detailed statistics: number of active trainees, content completion rate, average time spent, and overall engagement level.",
          screenshotAlt: "Progress statistics"
        },
        {
          title: "Analyze test results",
          description: "Review test results individually and collectively. Analyze the most difficult questions, success rates, and averages to improve educational content.",
          screenshotAlt: "Test analysis"
        },
        {
          title: "Export reports",
          description: "Export reports in multiple formats: PDF for sharing, Excel for advanced analysis, or CSV for import into other systems. Specify the time period and required data.",
          screenshotAlt: "Exporting reports"
        },
        {
          title: "Evaluate overall performance",
          description: "Use key performance indicators to evaluate training effectiveness: completion rate, trainee satisfaction, and achievement of learning objectives. Plan improvements based on data.",
          screenshotAlt: "Performance evaluation"
        }
      ]
    }
  }
};

export const studentTutorialDetails: Record<string, { ar: TutorialDetailData; en: TutorialDetailData }> = {
  "login": {
    ar: {
      id: "login",
      icon: LogIn,
      title: "كيفية تسجيل الدخول",
      description: "دليل مصور يوضح خطوات تسجيل الدخول إلى المنصة التدريبية والوصول إلى حسابك الشخصي.",
      duration: "3 دقائق",
      type: "guide",
      steps: [
        {
          title: "فتح صفحة تسجيل الدخول",
          description: "افتح متصفح الإنترنت على جهازك وتوجه إلى موقع سلاسة Go. اضغط على زر 'تسجيل الدخول' الظاهر في أعلى الصفحة الرئيسية.",
          screenshotAlt: "صفحة تسجيل الدخول",
          screenshot: "/screenshots/login-page.png"
        },
        {
          title: "إدخال البريد الإلكتروني",
          description: "في الحقل الأول، أدخل عنوان بريدك الإلكتروني الذي سجلت به في المنصة. تأكد من كتابته بشكل صحيح دون أخطاء إملائية.",
          screenshotAlt: "إدخال البريد",
          screenshot: "/screenshots/login-credentials.png"
        },
        {
          title: "إدخال كلمة المرور",
          description: "في الحقل الثاني، أدخل كلمة المرور الخاصة بك. إذا نسيت كلمة المرور، اضغط على رابط 'نسيت كلمة المرور' لاستعادتها.",
          screenshotAlt: "إدخال كلمة المرور",
          screenshot: "/screenshots/login-credentials.png"
        },
        {
          title: "الضغط على تسجيل الدخول",
          description: "بعد التأكد من صحة البيانات، اضغط على زر 'تسجيل الدخول'. انتظر لحظات قليلة حتى يتم التحقق من بياناتك.",
          screenshotAlt: "زر تسجيل الدخول",
          screenshot: "/screenshots/identity-verification.png"
        },
        {
          title: "الوصول للصفحة الرئيسية",
          description: "بعد تسجيل الدخول بنجاح، ستُنقل إلى صفحتك الرئيسية حيث ستجد دوراتك المسجلة، الإشعارات، والأنشطة القادمة.",
          screenshotAlt: "الصفحة الرئيسية",
          screenshot: "/screenshots/student-dashboard.png"
        }
      ]
    },
    en: {
      id: "login",
      icon: LogIn,
      title: "How to Log In",
      description: "Visual guide explaining the steps to log into the training platform and access your personal account.",
      duration: "3 min",
      type: "guide",
      steps: [
        {
          title: "Open the login page",
          description: "Open your web browser and navigate to the Salasah Go! website. Click the 'Login' button visible at the top of the homepage.",
          screenshotAlt: "Login page",
          screenshot: "/screenshots/login-page.png"
        },
        {
          title: "Enter your email",
          description: "In the first field, enter the email address you registered with on the platform. Make sure to type it correctly without spelling errors.",
          screenshotAlt: "Email input",
          screenshot: "/screenshots/login-credentials.png"
        },
        {
          title: "Enter your password",
          description: "In the second field, enter your password. If you forgot your password, click the 'Forgot Password' link to recover it.",
          screenshotAlt: "Password input",
          screenshot: "/screenshots/login-credentials.png"
        },
        {
          title: "Click login",
          description: "After confirming your information is correct, click the 'Login' button. Wait a few moments for your credentials to be verified.",
          screenshotAlt: "Login button",
          screenshot: "/screenshots/identity-verification.png"
        },
        {
          title: "Access the homepage",
          description: "After successfully logging in, you'll be taken to your homepage where you'll find your enrolled courses, notifications, and upcoming activities.",
          screenshotAlt: "Homepage",
          screenshot: "/screenshots/student-dashboard.png"
        }
      ]
    }
  },
  "courses": {
    ar: {
      id: "courses",
      icon: BookOpen,
      title: "اختيار الدورات التدريبية",
      description: "دليل تفاعلي لاستعراض الدورات المتاحة والتسجيل في البرامج التدريبية المناسبة.",
      duration: "5 دقائق",
      type: "interactive",
      steps: [
        {
          title: "تصفح كتالوج الدورات",
          description: "من الصفحة الرئيسية، انتقل إلى قسم 'كتالوج الدورات' أو 'استكشاف'. ستجد قائمة بجميع الدورات المتاحة مصنفة حسب الموضوع والمستوى.",
          screenshotAlt: "كتالوج الدورات",
          screenshot: "/screenshots/browse-catalog.png"
        },
        {
          title: "البحث عن دورة محددة",
          description: "استخدم شريط البحث للعثور على دورة معينة بالاسم أو الكلمات المفتاحية. يمكنك أيضاً استخدام الفلاتر لتضييق النتائج حسب المدة، المستوى، أو المدرب.",
          screenshotAlt: "البحث عن دورة",
          screenshot: "/screenshots/search-course.png"
        },
        {
          title: "قراءة تفاصيل الدورة",
          description: "اضغط على أي دورة لعرض تفاصيلها الكاملة: الوصف، المحتوى، المتطلبات المسبقة، مدة الدورة، وتقييمات المتدربين السابقين.",
          screenshotAlt: "تفاصيل الدورة",
          screenshot: "/screenshots/course-details.png"
        },
        {
          title: "التسجيل في الدورة",
          description: "إذا قررت الانضمام، اضغط على زر 'التسجيل' أو 'الانضمام للدورة'. قد تحتاج لتأكيد التسجيل أو إتمام عملية دفع إذا كانت الدورة مدفوعة.",
          screenshotAlt: "التسجيل في الدورة",
          screenshot: "/screenshots/access-course-content-2.png"
        },
        {
          title: "الوصول لمحتوى الدورة",
          description: "بعد التسجيل، ستظهر الدورة في قائمة 'دوراتي'. اضغط عليها لبدء رحلة التعلم والوصول لجميع المحتوى التعليمي.",
          screenshotAlt: "محتوى الدورة",
          screenshot: "/screenshots/access-course-content.png"
        }
      ]
    },
    en: {
      id: "courses",
      icon: BookOpen,
      title: "Selecting Training Courses",
      description: "Interactive guide for browsing available courses and enrolling in suitable training programs.",
      duration: "5 min",
      type: "interactive",
      steps: [
        {
          title: "Browse the course catalog",
          description: "From the homepage, go to the 'Course Catalog' or 'Explore' section. You'll find a list of all available courses categorized by topic and level.",
          screenshotAlt: "Course catalog",
          screenshot: "/screenshots/browse-catalog.png"
        },
        {
          title: "Search for a specific course",
          description: "Use the search bar to find a specific course by name or keywords. You can also use filters to narrow results by duration, level, or instructor.",
          screenshotAlt: "Course search",
          screenshot: "/screenshots/search-course.png"
        },
        {
          title: "Read course details",
          description: "Click on any course to view its full details: description, content, prerequisites, course duration, and previous trainee reviews.",
          screenshotAlt: "Course details",
          screenshot: "/screenshots/course-details.png"
        },
        {
          title: "Enroll in the course",
          description: "If you decide to join, click the 'Enroll' or 'Join Course' button. You may need to confirm enrollment or complete a payment process if the course is paid.",
          screenshotAlt: "Course enrollment",
          screenshot: "/screenshots/access-course-content-2.png"
        },
        {
          title: "Access course content",
          description: "After enrollment, the course will appear in your 'My Courses' list. Click on it to start your learning journey and access all educational content.",
          screenshotAlt: "Course content",
          screenshot: "/screenshots/access-course-content.png"
        }
      ]
    }
  },
  "training-start": {
    ar: {
      id: "training-start",
      icon: PlayCircle,
      title: "البدء بعملية التدريب",
      description: "مقاطع مرئية توضح كيفية بدء رحلة التعلم والتنقل بين محتويات الدورة التدريبية.",
      duration: "4 دقائق",
      type: "video",
      steps: [
        {
          title: "فتح الدورة المسجل بها",
          description: "من صفحتك الرئيسية أو قسم 'دوراتي'، اضغط على الدورة التي تريد متابعتها. ستفتح لك الصفحة الرئيسية للدورة.",
          screenshotAlt: "فتح الدورة",
          screenshot: "/screenshots/open-enrolled-course.png"
        },
        {
          title: "استعراض خطة الدورة",
          description: "قبل البدء، استعرض خطة الدورة لفهم هيكلها. ستجد قائمة بجميع الوحدات والدروس مع تقدير الوقت اللازم لكل جزء.",
          screenshotAlt: "خطة الدورة",
          screenshot: "/screenshots/view-course-plan.png"
        },
        {
          title: "بدء الدرس الأول",
          description: "اضغط على الدرس الأول لبدء رحلة التعلم. شاهد الفيديوهات، اقرأ المواد، وتفاعل مع المحتوى التفاعلي المتاح.",
          screenshotAlt: "الدرس الأول"
        },
        {
          title: "التنقل بين الوحدات",
          description: "بعد إكمال كل درس، ستظهر لك خيارات للانتقال للدرس التالي أو العودة للقائمة الرئيسية. يمكنك التنقل بحرية بين الوحدات المفتوحة.",
          screenshotAlt: "التنقل بين الوحدات"
        },
        {
          title: "حفظ التقدم",
          description: "يُحفظ تقدمك تلقائياً أثناء التعلم. يمكنك إيقاف الفيديو والعودة لاحقاً من نفس النقطة. شريط التقدم يوضح نسبة إكمالك للدورة.",
          screenshotAlt: "حفظ التقدم"
        }
      ]
    },
    en: {
      id: "training-start",
      icon: PlayCircle,
      title: "Starting the Training Process",
      description: "Video tutorials explaining how to begin your learning journey and navigate through course content.",
      duration: "4 min",
      type: "video",
      steps: [
        {
          title: "Open your enrolled course",
          description: "From your homepage or 'My Courses' section, click on the course you want to continue. The course's main page will open.",
          screenshotAlt: "Opening the course",
          screenshot: "/screenshots/open-enrolled-course.png"
        },
        {
          title: "Review the course plan",
          description: "Before starting, review the course plan to understand its structure. You'll find a list of all units and lessons with estimated time for each part.",
          screenshotAlt: "Course plan",
          screenshot: "/screenshots/view-course-plan.png"
        },
        {
          title: "Start the first lesson",
          description: "Click on the first lesson to start your learning journey. Watch videos, read materials, and interact with available interactive content.",
          screenshotAlt: "First lesson"
        },
        {
          title: "Navigate between units",
          description: "After completing each lesson, you'll see options to move to the next lesson or return to the main list. You can freely navigate between open units.",
          screenshotAlt: "Navigating between units"
        },
        {
          title: "Save your progress",
          description: "Your progress is automatically saved while learning. You can pause the video and return later from the same point. The progress bar shows your course completion percentage.",
          screenshotAlt: "Saving progress"
        }
      ]
    }
  },
  "virtual-classrooms": {
    ar: {
      id: "virtual-classrooms",
      icon: Video,
      title: "التعامل مع الفصول الافتراضية",
      description: "دليل إرشادي للانضمام والمشاركة في الفصول الافتراضية والجلسات المباشرة.",
      duration: "6 دقائق",
      type: "guide",
      steps: [
        {
          title: "الاطلاع على الجدول",
          description: "تحقق من جدول الجلسات المباشرة في قسم 'الفصول الافتراضية' أو في تقويم الدورة. ستجد مواعيد جميع الجلسات القادمة مع تفاصيلها.",
          screenshotAlt: "جدول الجلسات"
        },
        {
          title: "الانضمام للفصل الافتراضي",
          description: "قبل موعد الجلسة بدقائق، ستظهر لك خيار 'انضمام'. اضغط عليه وانتظر تحميل غرفة الاجتماع. تأكد من اتصال إنترنت مستقر.",
          screenshotAlt: "الانضمام للفصل"
        },
        {
          title: "إعداد الصوت والكاميرا",
          description: "عند الدخول، ستُسأل عن إعدادات الصوت والكاميرا. اختر الميكروفون والسماعات المناسبين. يمكنك تفعيل أو تعطيل الكاميرا حسب رغبتك.",
          screenshotAlt: "إعدادات الصوت والكاميرا"
        },
        {
          title: "المشاركة في النقاش",
          description: "للتحدث، استخدم زر رفع اليد وانتظر إذن المدرب. استخدم الدردشة لطرح الأسئلة الكتابية دون مقاطعة الشرح.",
          screenshotAlt: "المشاركة في النقاش"
        },
        {
          title: "استخدام أدوات التفاعل",
          description: "استفد من أدوات التفاعل المتاحة: التصويت، ردود الفعل السريعة، والسبورة التشاركية إذا أتاحها المدرب. هذه الأدوات تجعل الجلسة أكثر تفاعلية.",
          screenshotAlt: "أدوات التفاعل"
        }
      ]
    },
    en: {
      id: "virtual-classrooms",
      icon: Video,
      title: "Managing Virtual Classrooms",
      description: "Step-by-step guide for joining and participating in virtual classrooms and live sessions.",
      duration: "6 min",
      type: "guide",
      steps: [
        {
          title: "Check the schedule",
          description: "Check the live session schedule in the 'Virtual Classrooms' section or in the course calendar. You'll find the times of all upcoming sessions with their details.",
          screenshotAlt: "Session schedule"
        },
        {
          title: "Join the virtual classroom",
          description: "A few minutes before the session, you'll see a 'Join' option. Click on it and wait for the meeting room to load. Ensure you have a stable internet connection.",
          screenshotAlt: "Joining the classroom"
        },
        {
          title: "Set up audio and camera",
          description: "Upon entering, you'll be asked about audio and camera settings. Choose the appropriate microphone and speakers. You can enable or disable the camera as you wish.",
          screenshotAlt: "Audio and camera settings"
        },
        {
          title: "Participate in discussions",
          description: "To speak, use the raise hand button and wait for the trainer's permission. Use chat to ask written questions without interrupting the explanation.",
          screenshotAlt: "Participating in discussions"
        },
        {
          title: "Use interaction tools",
          description: "Take advantage of available interaction tools: polling, quick reactions, and the collaborative whiteboard if enabled by the trainer. These tools make the session more interactive.",
          screenshotAlt: "Interaction tools"
        }
      ]
    }
  },
  "interaction": {
    ar: {
      id: "interaction",
      icon: Users,
      title: "التفاعل مع المحتوى والتواصل",
      description: "دليل تفاعلي للتفاعل مع المحتوى التعليمي والتواصل مع المدربين والمتدربين الآخرين.",
      duration: "5 دقائق",
      type: "interactive",
      steps: [
        {
          title: "مشاهدة الفيديوهات",
          description: "اضغط على أي فيديو لتشغيله. يمكنك التحكم في السرعة، تفعيل الترجمة إن وجدت، والتقديم والترجيع. شاهد الفيديو بتركيز ودوّن الملاحظات المهمة.",
          screenshotAlt: "مشاهدة الفيديوهات"
        },
        {
          title: "قراءة المواد التعليمية",
          description: "اقرأ المواد النصية والعروض التقديمية المتاحة. يمكنك تحميلها للاطلاع عليها لاحقاً دون اتصال. استخدم أدوات التمييز إن توفرت.",
          screenshotAlt: "المواد التعليمية"
        },
        {
          title: "طرح الأسئلة والاستفسارات",
          description: "إذا واجهت صعوبة، استخدم قسم الأسئلة لطرح استفسارك. المدرب أو زملاؤك سيردون عليك. كن واضحاً ومحدداً في سؤالك.",
          screenshotAlt: "طرح الأسئلة"
        },
        {
          title: "المشاركة في المنتديات",
          description: "انضم لمنتديات النقاش الخاصة بالدورة. شارك أفكارك، أجب على أسئلة زملائك، واستفد من تجارب الآخرين. التفاعل يعزز التعلم.",
          screenshotAlt: "منتديات النقاش"
        },
        {
          title: "التواصل مع الزملاء",
          description: "تواصل مع زملائك في الدورة عبر الرسائل الخاصة أو مجموعات الدراسة. تبادلوا الموارد والملاحظات لإثراء تجربة التعلم الجماعية.",
          screenshotAlt: "التواصل مع الزملاء"
        }
      ]
    },
    en: {
      id: "interaction",
      icon: Users,
      title: "Interacting with Content & Communication",
      description: "Interactive guide for engaging with educational content and communicating with trainers and fellow trainees.",
      duration: "5 min",
      type: "interactive",
      steps: [
        {
          title: "Watch videos",
          description: "Click on any video to play it. You can control the speed, enable subtitles if available, and fast forward or rewind. Watch the video attentively and take important notes.",
          screenshotAlt: "Watching videos"
        },
        {
          title: "Read learning materials",
          description: "Read the text materials and presentations available. You can download them for offline viewing later. Use highlighting tools if available.",
          screenshotAlt: "Learning materials"
        },
        {
          title: "Ask questions",
          description: "If you encounter difficulty, use the questions section to ask your inquiry. The trainer or your peers will respond. Be clear and specific in your question.",
          screenshotAlt: "Asking questions"
        },
        {
          title: "Participate in forums",
          description: "Join the course discussion forums. Share your ideas, answer your peers' questions, and learn from others' experiences. Interaction enhances learning.",
          screenshotAlt: "Discussion forums"
        },
        {
          title: "Connect with peers",
          description: "Connect with your course peers through private messages or study groups. Exchange resources and notes to enrich the collective learning experience.",
          screenshotAlt: "Connecting with peers"
        }
      ]
    }
  },
  "assignments": {
    ar: {
      id: "assignments",
      icon: ClipboardCheck,
      title: "إنجاز المهام والواجبات",
      description: "مقاطع مرئية توضح كيفية إنجاز المهام المطلوبة ورفع الواجبات في الوقت المحدد.",
      duration: "5 دقائق",
      type: "video",
      steps: [
        {
          title: "عرض الواجبات المطلوبة",
          description: "انتقل إلى قسم 'الواجبات' في الدورة أو من الصفحة الرئيسية. ستجد قائمة بجميع الواجبات مع حالتها (جديد، قيد التنفيذ، مكتمل) ومواعيد التسليم.",
          screenshotAlt: "قائمة الواجبات"
        },
        {
          title: "قراءة تعليمات الواجب",
          description: "اضغط على الواجب لعرض تفاصيله الكاملة. اقرأ التعليمات بعناية، راجع معايير التقييم، وحمّل أي ملفات مرفقة قد تحتاجها.",
          screenshotAlt: "تعليمات الواجب"
        },
        {
          title: "إعداد الواجب",
          description: "أنجز الواجب حسب التعليمات. استخدم البرامج المناسبة لإعداد ملفك (Word, PDF, etc.). تأكد من استيفاء جميع المتطلبات قبل التسليم.",
          screenshotAlt: "إعداد الواجب"
        },
        {
          title: "رفع ملف الواجب",
          description: "اضغط على زر 'رفع الواجب' واختر الملف من جهازك. تأكد من الصيغة المطلوبة وحجم الملف. انتظر اكتمال الرفع قبل الانتقال.",
          screenshotAlt: "رفع الواجب"
        },
        {
          title: "تأكيد التسليم",
          description: "بعد الرفع، اضغط 'تأكيد التسليم'. ستتلقى رسالة تأكيد. يمكنك استبدال الملف قبل الموعد النهائي إذا احتجت لإجراء تعديلات.",
          screenshotAlt: "تأكيد التسليم"
        }
      ]
    },
    en: {
      id: "assignments",
      icon: ClipboardCheck,
      title: "Completing Tasks and Assignments",
      description: "Video tutorials explaining how to complete required tasks and submit assignments on time.",
      duration: "5 min",
      type: "video",
      steps: [
        {
          title: "View required assignments",
          description: "Go to the 'Assignments' section in the course or from the homepage. You'll find a list of all assignments with their status (new, in progress, completed) and deadlines.",
          screenshotAlt: "Assignments list"
        },
        {
          title: "Read assignment instructions",
          description: "Click on the assignment to view its full details. Read the instructions carefully, review assessment criteria, and download any attached files you may need.",
          screenshotAlt: "Assignment instructions"
        },
        {
          title: "Prepare the assignment",
          description: "Complete the assignment according to instructions. Use appropriate software to prepare your file (Word, PDF, etc.). Make sure to meet all requirements before submission.",
          screenshotAlt: "Preparing the assignment"
        },
        {
          title: "Upload assignment file",
          description: "Click the 'Upload Assignment' button and select the file from your device. Verify the required format and file size. Wait for the upload to complete before proceeding.",
          screenshotAlt: "Uploading the assignment"
        },
        {
          title: "Confirm submission",
          description: "After uploading, click 'Confirm Submission'. You'll receive a confirmation message. You can replace the file before the deadline if you need to make changes.",
          screenshotAlt: "Confirming submission"
        }
      ]
    }
  },
  "tests": {
    ar: {
      id: "tests",
      icon: FileQuestion,
      title: "إتمام الاختبارات",
      description: "دليل مفصل لفهم كيفية الدخول للاختبارات وحلها وتسليمها بشكل صحيح.",
      duration: "4 دقائق",
      type: "guide",
      steps: [
        {
          title: "الوصول لقسم الاختبارات",
          description: "من صفحة الدورة، انتقل إلى قسم 'الاختبارات' أو 'التقييمات'. ستجد قائمة بالاختبارات المتاحة مع حالتها ومواعيدها.",
          screenshotAlt: "قسم الاختبارات"
        },
        {
          title: "بدء الاختبار",
          description: "اضغط على الاختبار المطلوب ثم 'بدء الاختبار'. اقرأ التعليمات جيداً قبل البدء. إذا كان الاختبار محدد الوقت، سيبدأ العد التنازلي فوراً.",
          screenshotAlt: "بدء الاختبار"
        },
        {
          title: "الإجابة على الأسئلة",
          description: "أجب على كل سؤال بتركيز. انتقل بين الأسئلة باستخدام أزرار التنقل. يمكنك وضع علامة على أسئلة للمراجعة لاحقاً إذا لم تكن متأكداً.",
          screenshotAlt: "الإجابة على الأسئلة"
        },
        {
          title: "مراجعة الإجابات",
          description: "قبل التسليم، راجع جميع إجاباتك. ستظهر لك قائمة بالأسئلة التي أجبت عليها والتي تركتها أو وضعت عليها علامة للمراجعة.",
          screenshotAlt: "مراجعة الإجابات"
        },
        {
          title: "تسليم الاختبار",
          description: "بعد التأكد من إجاباتك، اضغط 'تسليم الاختبار'. ستظهر نتيجتك فوراً إذا كان الاختبار محدداً لذلك، أو ستُخطر عند صدور النتائج.",
          screenshotAlt: "تسليم الاختبار"
        }
      ]
    },
    en: {
      id: "tests",
      icon: FileQuestion,
      title: "Completing Tests",
      description: "Detailed guide for understanding how to access tests, answer them, and submit correctly.",
      duration: "4 min",
      type: "guide",
      steps: [
        {
          title: "Access the tests section",
          description: "From the course page, go to the 'Tests' or 'Assessments' section. You'll find a list of available tests with their status and dates.",
          screenshotAlt: "Tests section"
        },
        {
          title: "Start the test",
          description: "Click on the required test then 'Start Test'. Read the instructions carefully before starting. If the test is timed, the countdown will begin immediately.",
          screenshotAlt: "Starting the test"
        },
        {
          title: "Answer questions",
          description: "Answer each question with focus. Navigate between questions using navigation buttons. You can mark questions for later review if you're unsure.",
          screenshotAlt: "Answering questions"
        },
        {
          title: "Review answers",
          description: "Before submitting, review all your answers. You'll see a list of questions you answered, those you left blank, or marked for review.",
          screenshotAlt: "Reviewing answers"
        },
        {
          title: "Submit the test",
          description: "After confirming your answers, click 'Submit Test'. Your result will appear immediately if the test is set for that, or you'll be notified when results are released.",
          screenshotAlt: "Submitting the test"
        }
      ]
    }
  },
  "progress": {
    ar: {
      id: "progress",
      icon: TrendingUp,
      title: "متابعة التقدم في البرنامج",
      description: "دليل إرشادي لمتابعة تقدمك في الدورة والاطلاع على نتائجك وإنجازاتك.",
      duration: "4 دقائق",
      type: "guide",
      steps: [
        {
          title: "فتح لوحة التقدم",
          description: "من صفحتك الرئيسية أو داخل الدورة، انتقل إلى 'تقدمي' أو 'لوحة المتابعة'. ستجد نظرة عامة على جميع نشاطاتك وإنجازاتك.",
          screenshotAlt: "لوحة التقدم"
        },
        {
          title: "عرض نسبة الإنجاز",
          description: "شاهد نسبة إكمالك لكل دورة من خلال شريط التقدم. يوضح لك كم درساً أكملت وكم تبقى، مع تقدير للوقت اللازم لإنهاء الدورة.",
          screenshotAlt: "نسبة الإنجاز"
        },
        {
          title: "مراجعة الدرجات",
          description: "اطلع على درجاتك في الاختبارات والواجبات. ستجد تفصيلاً لكل تقييم مع الملاحظات إن وجدت. تابع متوسط درجاتك العام.",
          screenshotAlt: "مراجعة الدرجات"
        },
        {
          title: "الاطلاع على الشهادات",
          description: "بعد إكمال الدورة واجتياز متطلباتها، ستحصل على شهادة إتمام. يمكنك تحميلها ومشاركتها على شبكاتك المهنية.",
          screenshotAlt: "الشهادات"
        },
        {
          title: "تحميل التقارير",
          description: "يمكنك تحميل تقرير مفصل عن تقدمك بصيغة PDF. هذا التقرير يلخص جميع إنجازاتك ويمكن استخدامه لأغراض مهنية.",
          screenshotAlt: "تحميل التقارير"
        }
      ]
    },
    en: {
      id: "progress",
      icon: TrendingUp,
      title: "Tracking Program Progress",
      description: "Step-by-step guide for monitoring your course progress and viewing your results and achievements.",
      duration: "4 min",
      type: "guide",
      steps: [
        {
          title: "Open progress dashboard",
          description: "From your homepage or within the course, go to 'My Progress' or 'Tracking Dashboard'. You'll find an overview of all your activities and achievements.",
          screenshotAlt: "Progress dashboard"
        },
        {
          title: "View completion percentage",
          description: "See your completion percentage for each course through the progress bar. It shows how many lessons you've completed and how many remain, with an estimate of time needed to finish.",
          screenshotAlt: "Completion percentage"
        },
        {
          title: "Review grades",
          description: "View your grades in tests and assignments. You'll find details for each assessment with feedback if available. Track your overall grade average.",
          screenshotAlt: "Reviewing grades"
        },
        {
          title: "View certificates",
          description: "After completing the course and passing its requirements, you'll receive a completion certificate. You can download it and share it on your professional networks.",
          screenshotAlt: "Certificates"
        },
        {
          title: "Download reports",
          description: "You can download a detailed progress report in PDF format. This report summarizes all your achievements and can be used for professional purposes.",
          screenshotAlt: "Downloading reports"
        }
      ]
    }
  },
  "placements": {
    ar: {
      id: "placements",
      icon: ClipboardCheck,
      title: "حجز امتحان تحديد المستوى",
      description: "دليل خطوة بخطوة لاستعراض وحجز امتحان تحديد المستوى.",
      duration: "4 دقائق",
      type: "guide",
      steps: [
        {
          title: "الوصول إلى قسم امتحان تحديد المستوى",
          description: "من لوحة التحكم الخاصة بك، اضغط على 'Placements' للوصول إلى قائمة الاختبارات المتاحة.",
          screenshotAlt: "قسم امتحان تحديد المستوى"
        },
        {
          title: "استعراض الاختبارات المتاحة",
          description: "تصفح قائمة امتحانات تحديد المستوى المتاحة. يمكنك رؤية ملخص لكل اختبار يشمل الوصف والمتطلبات والمدة.",
          screenshotAlt: "قائمة الاختبارات"
        },
        {
          title: "عرض تفاصيل الاختبار",
          description: "اضغط على أي اختبار لعرض تفاصيله الكاملة: الوصف التفصيلي، المتطلبات اللازمة، ومدة الاختبار.",
          screenshotAlt: "تفاصيل الاختبار"
        },
        {
          title: "حجز الاختبار",
          description: "اضغط على زر 'Book Placement' للمتابعة في عملية الحجز.",
          screenshotAlt: "زر الحجز"
        },
        {
          title: "تأكيد البيانات وإرسال الطلب",
          description: "راجع بياناتك الشخصية وتأكد من صحتها، ثم اضغط على إرسال الطلب. ستصلك رسالة تأكيد بعد إرسال طلب الحجز بنجاح.",
          screenshotAlt: "تأكيد الطلب"
        }
      ]
    },
    en: {
      id: "placements",
      icon: ClipboardCheck,
      title: "Booking a Placement",
      description: "Step-by-step guide for browsing and booking available placement opportunities.",
      duration: "4 min",
      type: "guide",
      steps: [
        {
          title: "Access the Placements section",
          description: "From your Dashboard, click on 'Placements' to access the list of available opportunities.",
          screenshotAlt: "Placements section"
        },
        {
          title: "Browse available opportunities",
          description: "Browse the list of available placement opportunities. You can see a summary of each opportunity including the provider, field, and duration.",
          screenshotAlt: "Available opportunities"
        },
        {
          title: "View placement details",
          description: "Click on any placement to view its full details: description, requirements, and duration.",
          screenshotAlt: "Placement details"
        },
        {
          title: "Book the placement",
          description: "Click the 'Book Placement' button to continue with the booking process.",
          screenshotAlt: "Book button"
        },
        {
          title: "Confirm details and submit",
          description: "Review your personal details and confirm they are correct, then submit your request. You will receive a confirmation message once your booking is submitted successfully.",
          screenshotAlt: "Confirm request"
        }
      ]
    }
  }
};

export const tutorialIds = {
  teacher: ["login", "courses", "virtual-classrooms", "training-start", "tests", "assignments", "inquiries", "reports"],
  student: ["login", "placements", "courses", "training-start", "virtual-classrooms", "interaction", "assignments", "tests", "progress"]
};
