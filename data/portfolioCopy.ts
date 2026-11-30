export type Language = "en" | "id";

type ProjectCopy = {
  title: string;
  description: string;
  date: string;
};

type PortfolioCopy = {
  nav: {
    about: string;
    experience: string;
    skills: string;
    projects: string;
    contact: string;
    label: string;
  };
  hero: {
    greeting: string;
    description: string;
    explore: string;
    about: string;
    scroll: string;
    scrollLabel: string;
    duckAlt: string;
  };
  about: {
    label: string;
    title: string;
    description: string;
    education: string;
    degree: string;
    university: string;
    studyDates: string;
    focus: string;
    previousEducation: string;
    previousDegree: string;
    previousSchool: string;
    previousDates: string;
    profileAlt: string;
  };
  experience: {
    label: string;
    title: string;
    entries: {
      role: string;
      organization: string;
      period: string;
      details: string[];
    }[];
  };
  skills: {
    label: string;
    title: string;
    carouselLabel: string;
    previous: string;
    next: string;
  };
  projects: {
    label: string;
    title: string;
    description: string;
    source: string;
    demo: string;
    entries: Record<string, ProjectCopy>;
  };
  contact: {
    label: string;
    title: string;
    description: string;
    github: string;
    linkedin: string;
  };
};

export const portfolioCopy: Record<Language, PortfolioCopy> = {
  en: {
    nav: {
      about: "About",
      experience: "Experience",
      skills: "Tech stack",
      projects: "Projects",
      contact: "Contact",
      label: "Main navigation",
    },
    hero: {
      greeting: "Hi, I'm",
      description:
        "I build interactive, user-friendly web experiences, exploring the web ecosystem as calmly as a duck on a lake.",
      explore: "Explore projects",
      about: "About me",
      scroll: "Scroll to dive in",
      scrollLabel: "Scroll to the about section",
      duckAlt: "Duckfolio duck mascot",
    },
    about: {
      label: "01 / About me",
      title: "Bringing ideas to life on the web.",
      description:
        "I'm Novebrian Setya Purwanto, a Junior Web Developer who enjoys building interactive, easy-to-use web applications. I'm always exploring new technologies, committed to high-quality work, and focused on delivering projects responsibly.",
      education: "Education",
      degree: "B.Sc. in Information Systems",
      university: "Universitas AMIKOM Yogyakarta",
      studyDates: "September 2022 – March 2026",
      focus:
        "Focused on digital business, web development, and mobile application development.",
      previousEducation: "Previous education",
      previousDegree: "Social Sciences",
      previousSchool: "SMA Negeri 3 Klaten",
      previousDates: "July 2017 – July 2020",
      profileAlt: "Novebrian's profile photo",
    },
    experience: {
      label: "02 / Journey",
      title: "Experience & contributions",
      entries: [
        {
          role: "Web Developer Intern (Maganghub)",
          organization: "Yayasan Smart Cendekia",
          period: "November 2026 – Present",
          details: [
            "Maintained and optimized the foundation's WordPress landing page.",
            "Built an internal dashboard for financial cash-flow reporting.",
            "Developed activity planning and meeting-minutes archiving features.",
          ],
        },
        {
          role: "Computer Laboratory Assistant",
          organization: "Amikom Yogyakarta Assistant Forum",
          period: "October 2024 – August 2025",
          details: [
            "Assisted practical classes in database design, data structures, digital business, statistics, and structured programming.",
            "Assisted the Mobile Apps division of the Technology Engineering Project in December 2024.",
          ],
        },
      ],
    },
    skills: {
      label: "03 / Toolkit",
      title: "Technologies I work with",
      carouselLabel: "Technology logo carousel",
      previous: "Show previous technologies",
      next: "Show more technologies",
    },
    projects: {
      label: "04 / Selected work",
      title: "Featured projects",
      description:
        "A few projects from my journey. Each card includes a summary, technologies, and links.",
      source: "Source code",
      demo: "Live demo",
      entries: {
        Fintrack: {
          title: "Fintrack — Personal Finance Management App",
          description:
            "A personal finance app for tracking income, expenses, and savings goals, with a clean interface and a smooth user experience.",
          date: "November 27, 2026",
        },
        locatour: {
          title: "Locatour — Virtual Travel Destination App",
          description:
            "A directory and location-search app for tourism, culinary destinations, and accommodation, built with CodeIgniter 4 and Bootstrap 5.",
          date: "December 19, 2025 – January 18, 2026",
        },
        aquamass: {
          title: "Aquamass — Drinking Water Intake Tracker",
          description:
            "A minimalist hydration tracker that estimates daily water intake based on body mass using a standardized hydration formula.",
          date: "September 3, 2026",
        },
        "sadar-app": {
          title: "Sadar App — Health Monitoring App",
          description:
            "An application designed to help people monitor their health simply and effectively.",
          date: "July 7, 2025",
        },
        "agaricus-lepiota": {
          title: "Agaricus Lepiota — Mycological Research App",
          description:
            "A Streamlit mushroom-classification app that predicts whether a mushroom is edible or poisonous and includes a data-visualization dashboard. It uses a Random Forest model with separate training and prediction workflows.",
          date: "June 16, 2025 – July 1, 2025",
        },
      },
    },
    contact: {
      label: "Let's connect",
      title: "Let's build something meaningful.",
      description:
        "I'm open to meeting new people, sharing ideas, and collaborating on web and application projects.",
      github: "Connect on GitHub",
      linkedin: "LinkedIn",
    },
  },
  id: {
    nav: {
      about: "Tentang",
      experience: "Pengalaman",
      skills: "Teknologi",
      projects: "Proyek",
      contact: "Kontak",
      label: "Navigasi utama",
    },
    hero: {
      greeting: "Halo, saya",
      description:
        "Saya membangun pengalaman web yang interaktif dan mudah digunakan menjelajahi ekosistem web setenang bebek di danau.",
      explore: "Jelajahi proyek",
      about: "Tentang saya",
      scroll: "Gulir untuk menyelam",
      scrollLabel: "Gulir ke bagian tentang saya",
      duckAlt: "Maskot bebek Duckfolio",
    },
    about: {
      label: "01 / Tentang saya",
      title: "Menghidupkan ide di web.",
      description:
        "Saya Novebrian Setya Purwanto, Junior Web Developer yang senang membangun aplikasi web interaktif dan mudah digunakan. Saya terus mengeksplorasi teknologi baru, menjaga kualitas hasil kerja, dan menyelesaikan setiap proyek dengan penuh tanggung jawab.",
      education: "Pendidikan",
      degree: "Sarjana Komputer, Sistem Informasi",
      university: "Universitas AMIKOM Yogyakarta",
      studyDates: "September 2022 – Maret 2026",
      focus:
        "Berfokus pada bisnis digital, pengembangan web, dan pengembangan aplikasi mobile.",
      previousEducation: "Pendidikan sebelumnya",
      previousDegree: "Ilmu Pengetahuan Sosial",
      previousSchool: "SMA Negeri 3 Klaten",
      previousDates: "Juli 2017 – Juli 2020",
      profileAlt: "Foto profil Novebrian",
    },
    experience: {
      label: "02 / Perjalanan",
      title: "Pengalaman & kontribusi",
      entries: [
        {
          role: "Web Developer Intern (Maganghub)",
          organization: "Yayasan Smart Cendekia",
          period: "November 2026 – Sekarang",
          details: [
            "Memelihara dan mengoptimalkan landing page WordPress yayasan.",
            "Membangun dashboard internal untuk laporan arus kas.",
            "Mengembangkan fitur perencanaan aktivitas dan pengarsipan notulen rapat.",
          ],
        },
        {
          role: "Asisten Laboratorium Komputer",
          organization: "Forum Asisten AMIKOM Yogyakarta",
          period: "Oktober 2024 – Agustus 2025",
          details: [
            "Mendampingi praktikum desain basis data, struktur data, bisnis digital, statistika, dan pemrograman terstruktur.",
            "Menjadi asisten pengajar divisi Mobile Apps pada Technology Engineering Project di Desember 2024.",
          ],
        },
      ],
    },
    skills: {
      label: "03 / Perangkat kerja",
      title: "Teknologi yang saya gunakan",
      carouselLabel: "Carousel logo teknologi",
      previous: "Tampilkan teknologi sebelumnya",
      next: "Tampilkan teknologi berikutnya",
    },
    projects: {
      label: "04 / Karya pilihan",
      title: "Proyek unggulan",
      description:
        "Beberapa proyek dari perjalanan saya. Setiap kartu berisi ringkasan, teknologi, dan tautan.",
      source: "Kode sumber",
      demo: "Demo langsung",
      entries: {
        Fintrack: {
          title: "Fintrack — Aplikasi Pengelolaan Keuangan Pribadi",
          description:
            "Aplikasi keuangan pribadi untuk mencatat pemasukan, pengeluaran, dan target tabungan dengan antarmuka yang rapi dan mudah digunakan.",
          date: "27 November 2026",
        },
        locatour: {
          title: "Locatour — Aplikasi Destinasi Wisata Virtual",
          description:
            "Direktori dan pencarian lokasi wisata, kuliner, serta penginapan yang dibangun dengan CodeIgniter 4 dan Bootstrap 5.",
          date: "19 Desember 2025 – 18 Januari 2026",
        },
        aquamass: {
          title: "Aquamass — Pelacak Asupan Air Minum",
          description:
            "Aplikasi minimalis untuk memperkirakan kebutuhan air harian berdasarkan berat badan menggunakan formula hidrasi terstandar.",
          date: "3 September 2026",
        },
        "sadar-app": {
          title: "Sadar App — Aplikasi Pemantauan Kesehatan",
          description:
            "Aplikasi yang dirancang untuk membantu pengguna memantau kesehatan dengan mudah dan efektif.",
          date: "7 Juli 2025",
        },
        "agaricus-lepiota": {
          title: "Agaricus Lepiota — Aplikasi Riset Mikologi",
          description:
            "Aplikasi klasifikasi jamur berbasis Streamlit untuk memprediksi apakah jamur dapat dimakan, dilengkapi dashboard visualisasi data. Model Random Forest menggunakan alur pelatihan dan prediksi yang terpisah.",
          date: "16 Juni 2025 – 1 Juli 2025",
        },
      },
    },
    contact: {
      label: "Mari terhubung",
      title: "Mari buat sesuatu yang bermakna.",
      description:
        "Saya terbuka untuk berkenalan, berbagi ide, dan berkolaborasi dalam proyek web maupun aplikasi.",
      github: "Terhubung melalui GitHub",
      linkedin: "LinkedIn",
    },
  },
};
