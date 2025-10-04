export interface Translations {
  // Navigation
  nav: {
    services: string;
    process: string;
    results: string;
    contact: string;
  };
  
  // Hero Section
  hero: {
    tagline: string;
    title1: string;
    title2: string;
    description: string;
    cta: string;
  };
  
  // Services Section
  services: {
    title: string;
    subtitle: string;
    leadCapture: {
      title: string;
      description: string;
      features: string[];
    };
    support: {
      title: string;
      description: string;
      features: string[];
    };
    appointment: {
      title: string;
      description: string;
      features: string[];
    };
  };
  
  // Process Section
  process: {
    title: string;
    subtitle: string;
    cta: string;
    steps: {
      discover: {
        title: string;
        description: string;
      };
      integrate: {
        title: string;
        description: string;
      };
      automate: {
        title: string;
        description: string;
      };
      optimize: {
        title: string;
        description: string;
      };
    };
  };
  
  // Results Section
  results: {
    title: string;
    subtitle: string;
    stats: {
      roi: {
        label: string;
        description: string;
      };
      time: {
        label: string;
        description: string;
      };
      savings: {
        label: string;
        description: string;
      };
      businesses: {
        label: string;
        description: string;
      };
    };
  };
  
  // Contact Section
  contact: {
    title: string;
    subtitle: string;
    formTitle: string;
    form: {
      name: string;
      email: string;
      company: string;
      message: string;
      submit: string;
      submitting: string;
    };
    success: string;
    error: string;
  };
  
  // Footer
  footer: {
    description: string;
    services: {
      title: string;
      leadCapture: string;
      support: string;
      appointment: string;
    };
    company: {
      title: string;
      process: string;
      contact: string;
      privacy: string;
      terms: string;
    };
    copyright: string;
  };
  
  // Privacy Policy
  privacy: {
    title: string;
    effectiveDate: string;
    backButton: string;
    sections: {
      intro: string;
      infoCollected: {
        title: string;
        content: string;
        personal: string;
        usage: string;
        cookies: string;
      };
      howWeUse: {
        title: string;
        content: string;
        items: string[];
      };
      sharing: {
        title: string;
        content: string;
        providers: string;
        legal: string;
      };
      security: {
        title: string;
        content: string;
      };
      rights: {
        title: string;
        content: string;
        items: string[];
      };
      thirdParty: {
        title: string;
        content: string;
      };
      updates: {
        title: string;
        content: string;
      };
      contact: {
        title: string;
        content: string;
        company: string;
        email: string;
        location: string;
      };
    };
  };
  
  // Terms of Service
  terms: {
    title: string;
    effectiveDate: string;
    backButton: string;
    sections: {
      acceptance: {
        title: string;
        content: string;
      };
      services: {
        title: string;
        content: string;
        items: string[];
        note: string;
      };
      use: {
        title: string;
        content: string;
        items: string[];
      };
      intellectual: {
        title: string;
        content: string;
      };
      payment: {
        title: string;
        content: string;
      };
      liability: {
        title: string;
        content: string;
      };
      warranties: {
        title: string;
        content: string;
      };
      termination: {
        title: string;
        content: string;
      };
      governing: {
        title: string;
        content: string;
      };
      changes: {
        title: string;
        content: string;
      };
      contact: {
        title: string;
        content: string;
        email: string;
      };
    };
  };
}

export const translations: Record<'en' | 'fr', Translations> = {
  en: {
    nav: {
      services: 'SERVICES',
      process: 'PROCESS',
      results: 'RESULTS',
      contact: 'CONTACT'
    },
    hero: {
      tagline: 'AI AUTOMATION SPECIALISTS',
      title1: 'AUTOMATE',
      title2: 'YOUR BUSINESS',
      description: 'Transform your operations with cutting-edge AI automation. We eliminate repetitive tasks, streamline workflows, and unlock exponential growth for forward-thinking businesses.',
      cta: 'GET FREE CONSULTATION'
    },
    services: {
      title: 'OUR SERVICES',
      subtitle: 'We deliver cutting-edge AI automation solutions that transform how businesses operate, scale, and compete in the digital age.',
      leadCapture: {
        title: 'LEAD CAPTURE & CRM INTEGRATION',
        description: 'Seamlessly capture leads and sync them directly into your CRM to streamline sales pipelines and boost conversions.',
        features: ['Lead Qualification', 'CRM Synchronization', 'Pipeline Automation']
      },
      support: {
        title: 'CUSTOMER SUPPORT TICKET MANAGEMENT',
        description: 'Automate customer support workflows with intelligent ticket routing, faster response times, and improved client satisfaction.',
        features: ['Intelligent Routing', 'Response Automation', 'Client Satisfaction']
      },
      appointment: {
        title: 'APPOINTMENT SETTING',
        description: 'Smart scheduling and automated reminders to reduce no-shows and make it easier for clients to book your services.',
        features: ['Smart Scheduling', 'Automated Reminders', 'No-Show Reduction']
      }
    },
    process: {
      title: 'OUR PROCESS',
      subtitle: 'A proven methodology that delivers results. From initial consultation to ongoing optimization, we ensure your AI automation journey is smooth and successful.',
      cta: 'START YOUR PROJECT',
      steps: {
        discover: {
          title: 'DISCOVER',
          description: 'We analyze your goals and map the best automation strategy for your business.'
        },
        integrate: {
          title: 'INTEGRATE',
          description: 'We connect CRMs, ticketing systems, and scheduling tools seamlessly.'
        },
        automate: {
          title: 'AUTOMATE',
          description: 'We streamline lead capture, support, and booking with smart workflows.'
        },
        optimize: {
          title: 'OPTIMIZE',
          description: 'We monitor, refine, and scale your automations as your business grows.'
        }
      }
    },
    results: {
      title: 'PROVEN RESULTS',
      subtitle: 'Our AI automation solutions deliver measurable impact. Here\'s what our clients achieve when they partner with RM12.',
      stats: {
        roi: {
          label: 'Average ROI Increase',
          description: 'Our clients see dramatic returns on their AI automation investments'
        },
        time: {
          label: 'Time Saved Per Week',
          description: 'Eliminate repetitive tasks and focus on strategic growth'
        },
        savings: {
          label: 'Cost Savings Generated',
          description: 'Total operational cost reductions across our client base'
        },
        businesses: {
          label: 'Businesses Transformed',
          description: 'Companies across industries trust us with their automation'
        }
      }
    },
    contact: {
      title: 'GET STARTED',
      subtitle: 'Ready to transform your business with AI automation? Let\'s discuss your project and create a custom solution that drives real results.',
      formTitle: 'SEND US A MESSAGE',
      form: {
        name: 'Your Name',
        email: 'Your Email',
        company: 'Company Name',
        message: 'Tell us about your automation needs...',
        submit: 'SEND MESSAGE',
        submitting: 'SENDING...'
      },
      success: 'Thank you! Your message has been sent successfully. We\'ll get back to you soon.',
      error: 'Sorry, there was an error sending your message. Please try again.'
    },
    footer: {
      description: 'Transforming businesses through cutting-edge AI automation solutions. Your partner in the digital revolution.',
      services: {
        title: 'SERVICES',
        leadCapture: 'Lead Capture & CRM',
        support: 'Support Ticket Management',
        appointment: 'Appointment Setting'
      },
      company: {
        title: 'COMPANY',
        process: 'Our Process',
        contact: 'Contact',
        privacy: 'Privacy Policy',
        terms: 'Terms of Service'
      },
      copyright: 'RM12 © 2025. ALL RIGHTS RESERVED. RM12 AI SOLUTIONS, QUEBEC CANADA.'
    },
    privacy: {
      title: 'PRIVACY POLICY',
      effectiveDate: 'EFFECTIVE DATE: SEPTEMBER 30, 2025',
      backButton: 'BACK TO HOME PAGE',
      sections: {
        intro: 'At RM12, your privacy is important to us. This Privacy Policy explains how we collect, use, and protect your information when you visit our website or use our services.',
        infoCollected: {
          title: '1. INFORMATION WE COLLECT',
          content: 'We may collect the following types of information when you interact with our website:',
          personal: 'Personal Information: Name, email address, phone number, and other details you provide through contact forms or when booking a call.',
          usage: 'Usage Data: Information about how you use our website, such as pages visited, time spent, and browser/device details.',
          cookies: 'Cookies: Small files stored on your device to improve user experience and track website performance.'
        },
        howWeUse: {
          title: '2. HOW WE USE YOUR INFORMATION',
          content: 'We use your information to:',
          items: [
            'Provide and improve our services.',
            'Respond to inquiries and support requests.',
            'Send updates, offers, or marketing communications (you may opt out anytime).',
            'Analyze website traffic and performance.'
          ]
        },
        sharing: {
          title: '3. SHARING YOUR INFORMATION',
          content: 'We do not sell or rent your personal information. We may share data with:',
          providers: 'Service Providers (e.g., CRM platforms, hosting providers) who help us deliver our services.',
          legal: 'Legal Authorities if required by law or to protect our rights.'
        },
        security: {
          title: '4. DATA SECURITY',
          content: 'We implement reasonable security measures to protect your data. However, no method of transmission or storage is 100% secure, and we cannot guarantee absolute security.'
        },
        rights: {
          title: '5. YOUR RIGHTS',
          content: 'Depending on your location, you may have rights to:',
          items: [
            'Access, update, or delete your personal information.',
            'Opt out of marketing communications.',
            'Request a copy of the data we hold about you.'
          ]
        },
        thirdParty: {
          title: '6. THIRD-PARTY LINKS',
          content: 'Our website may contain links to external sites. We are not responsible for the privacy practices or content of those sites.'
        },
        updates: {
          title: '7. UPDATES TO THIS POLICY',
          content: 'We may update this Privacy Policy from time to time. Changes will be posted on this page with the updated effective date.'
        },
        contact: {
          title: '8. CONTACT US',
          content: 'If you have any questions about this Privacy Policy, please contact us at:',
          company: 'RM12 AI Automations',
          email: 'Email: alexandre@rm12.ca',
          location: 'Location: Quebec, Canada'
        }
      }
    },
    terms: {
      title: 'TERMS OF SERVICE',
      effectiveDate: 'EFFECTIVE DATE: OCTOBER 1, 2025',
      backButton: 'BACK TO HOME PAGE',
      sections: {
        acceptance: {
          title: '1. ACCEPTANCE OF TERMS',
          content: 'By accessing this website or using our services, you agree to these Terms of Service and our Privacy Policy. If you do not agree, you may not use our website or services.'
        },
        services: {
          title: '2. SERVICES PROVIDED',
          content: 'RM12 provides AI automation services, including but not limited to:',
          items: [
            'Lead capture & CRM integration',
            'Customer support ticket management',
            'Appointment setting solutions'
          ],
          note: 'We may update or modify our services at any time without prior notice.'
        },
        use: {
          title: '3. USE OF WEBSITE',
          content: 'You agree not to use our website or services for:',
          items: [
            'Any unlawful purpose',
            'Attempting to gain unauthorized access to our systems',
            'Interfering with the security or performance of the website'
          ]
        },
        intellectual: {
          title: '4. INTELLECTUAL PROPERTY',
          content: 'All content on this website, including text, graphics, logos, and software, is the property of RM12 and protected by intellectual property laws. You may not copy, distribute, or exploit any content without prior written consent.'
        },
        payment: {
          title: '5. PAYMENT AND SUBSCRIPTIONS',
          content: 'If you purchase services from RM12, you agree to provide accurate billing information. Payments must be made in full before services are delivered unless otherwise agreed in writing.'
        },
        liability: {
          title: '6. LIMITATION OF LIABILITY',
          content: 'RM12 is not liable for any damages arising from the use or inability to use our services, including indirect, incidental, or consequential damages.'
        },
        warranties: {
          title: '7. DISCLAIMER OF WARRANTIES',
          content: 'Our services are provided "as is" and "as available." We make no warranties, express or implied, regarding the performance, accuracy, or reliability of our services.'
        },
        termination: {
          title: '8. TERMINATION',
          content: 'We reserve the right to suspend or terminate your access to our website or services at our sole discretion, without notice, if you violate these Terms of Service.'
        },
        governing: {
          title: '9. GOVERNING LAW',
          content: 'These Terms of Service are governed by the laws of Quebec, Canada, without regard to its conflict of law principles.'
        },
        changes: {
          title: '10. CHANGES TO TERMS',
          content: 'We may update these Terms of Service from time to time. Any changes will be posted on this page with an updated effective date.'
        },
        contact: {
          title: '11. CONTACT US',
          content: 'If you have any questions about these Terms, please contact us at:',
          email: '📧 alexandre@rm12.ca'
        }
      }
    }
  },
  fr: {
    nav: {
      services: 'SERVICES',
      process: 'PROCESSUS',
      results: 'RÉSULTATS',
      contact: 'CONTACT'
    },
    hero: {
      tagline: 'SPÉCIALISTES EN AUTOMATISATION IA',
      title1: 'AUTOMATISEZ',
      title2: 'VOTRE ENTREPRISE',
      description: 'Transformez vos opérations avec une automatisation IA de pointe. Nous éliminons les tâches répétitives, rationalisons les flux de travail et libérons une croissance exponentielle pour les entreprises avant-gardistes.',
      cta: 'CONSULTATION GRATUITE'
    },
    services: {
      title: 'NOS SERVICES',
      subtitle: 'Nous offrons des solutions d\'automatisation IA de pointe qui transforment la façon dont les entreprises opèrent, évoluent et rivalisent à l\'ère numérique.',
      leadCapture: {
        title: 'CAPTURE DE PROSPECTS ET INTÉGRATION CRM',
        description: 'Capturez facilement les prospects et synchronisez-les directement dans votre CRM pour rationaliser les pipelines de vente et augmenter les conversions.',
        features: ['Qualification des prospects', 'Synchronisation CRM', 'Automatisation du pipeline']
      },
      support: {
        title: 'GESTION DES TICKETS DE SUPPORT CLIENT',
        description: 'Automatisez les flux de travail du support client avec un routage intelligent des tickets, des temps de réponse plus rapides et une satisfaction client améliorée.',
        features: ['Routage intelligent', 'Automatisation des réponses', 'Satisfaction client']
      },
      appointment: {
        title: 'PRISE DE RENDEZ-VOUS',
        description: 'Planification intelligente et rappels automatisés pour réduire les absences et faciliter la réservation de vos services par les clients.',
        features: ['Planification intelligente', 'Rappels automatisés', 'Réduction des absences']
      }
    },
    process: {
      title: 'NOTRE PROCESSUS',
      subtitle: 'Une méthodologie éprouvée qui livre des résultats. De la consultation initiale à l\'optimisation continue, nous nous assurons que votre parcours d\'automatisation IA soit fluide et réussi.',
      cta: 'DÉMARRER VOTRE PROJET',
      steps: {
        discover: {
          title: 'DÉCOUVRIR',
          description: 'Nous analysons vos objectifs et cartographions la meilleure stratégie d\'automatisation pour votre entreprise.'
        },
        integrate: {
          title: 'INTÉGRER',
          description: 'Nous connectons les CRM, systèmes de tickets et outils de planification de manière transparente.'
        },
        automate: {
          title: 'AUTOMATISER',
          description: 'Nous rationalisons la capture de prospects, le support et la réservation avec des flux de travail intelligents.'
        },
        optimize: {
          title: 'OPTIMISER',
          description: 'Nous surveillons, affinons et adaptons vos automatisations à mesure que votre entreprise grandit.'
        }
      }
    },
    results: {
      title: 'RÉSULTATS PROUVÉS',
      subtitle: 'Nos solutions d\'automatisation IA offrent un impact mesurable. Voici ce que nos clients accomplissent lorsqu\'ils s\'associent avec RM12.',
      stats: {
        roi: {
          label: 'Augmentation moyenne du ROI',
          description: 'Nos clients voient des retours spectaculaires sur leurs investissements en automatisation IA'
        },
        time: {
          label: 'Temps économisé par semaine',
          description: 'Éliminez les tâches répétitives et concentrez-vous sur la croissance stratégique'
        },
        savings: {
          label: 'Économies de coûts générées',
          description: 'Réductions totales des coûts opérationnels dans notre base de clients'
        },
        businesses: {
          label: 'Entreprises transformées',
          description: 'Des entreprises de tous secteurs nous font confiance pour leur automatisation'
        }
      }
    },
    contact: {
      title: 'COMMENCER',
      subtitle: 'Prêt à transformer votre entreprise avec l\'automatisation IA ? Discutons de votre projet et créons une solution personnalisée qui génère de vrais résultats.',
      formTitle: 'ENVOYEZ-NOUS UN MESSAGE',
      form: {
        name: 'Votre nom',
        email: 'Votre courriel',
        company: 'Nom de l\'entreprise',
        message: 'Parlez-nous de vos besoins d\'automatisation...',
        submit: 'ENVOYER LE MESSAGE',
        submitting: 'ENVOI EN COURS...'
      },
      success: 'Merci ! Votre message a été envoyé avec succès. Nous vous répondrons bientôt.',
      error: 'Désolé, il y a eu une erreur lors de l\'envoi de votre message. Veuillez réessayer.'
    },
    footer: {
      description: 'Transformer les entreprises grâce à des solutions d\'automatisation IA de pointe. Votre partenaire dans la révolution numérique.',
      services: {
        title: 'SERVICES',
        leadCapture: 'Capture de prospects et CRM',
        support: 'Gestion des tickets de support',
        appointment: 'Prise de rendez-vous'
      },
      company: {
        title: 'ENTREPRISE',
        process: 'Notre processus',
        contact: 'Contact',
        privacy: 'Politique de confidentialité',
        terms: 'Conditions d\'utilisation'
      },
      copyright: 'RM12 © 2025. TOUS DROITS RÉSERVÉS. RM12 SOLUTIONS IA, QUÉBEC CANADA.'
    },
    privacy: {
      title: 'POLITIQUE DE CONFIDENTIALITÉ',
      effectiveDate: 'DATE D\'ENTRÉE EN VIGUEUR : 30 SEPTEMBRE 2025',
      backButton: 'RETOUR À LA PAGE D\'ACCUEIL',
      sections: {
        intro: 'Chez RM12, votre confidentialité est importante pour nous. Cette politique de confidentialité explique comment nous collectons, utilisons et protégeons vos informations lorsque vous visitez notre site Web ou utilisez nos services.',
        infoCollected: {
          title: '1. INFORMATIONS QUE NOUS COLLECTONS',
          content: 'Nous pouvons collecter les types d\'informations suivants lorsque vous interagissez avec notre site Web :',
          personal: 'Informations personnelles : Nom, adresse courriel, numéro de téléphone et autres détails que vous fournissez via les formulaires de contact ou lors de la réservation d\'un appel.',
          usage: 'Données d\'utilisation : Informations sur la façon dont vous utilisez notre site Web, telles que les pages visitées, le temps passé et les détails du navigateur/appareil.',
          cookies: 'Cookies : Petits fichiers stockés sur votre appareil pour améliorer l\'expérience utilisateur et suivre les performances du site Web.'
        },
        howWeUse: {
          title: '2. COMMENT NOUS UTILISONS VOS INFORMATIONS',
          content: 'Nous utilisons vos informations pour :',
          items: [
            'Fournir et améliorer nos services.',
            'Répondre aux demandes de renseignements et aux demandes de support.',
            'Envoyer des mises à jour, des offres ou des communications marketing (vous pouvez vous désabonner à tout moment).',
            'Analyser le trafic et les performances du site Web.'
          ]
        },
        sharing: {
          title: '3. PARTAGE DE VOS INFORMATIONS',
          content: 'Nous ne vendons ni ne louons vos informations personnelles. Nous pouvons partager des données avec :',
          providers: 'Fournisseurs de services (par exemple, plateformes CRM, fournisseurs d\'hébergement) qui nous aident à fournir nos services.',
          legal: 'Autorités légales si requis par la loi ou pour protéger nos droits.'
        },
        security: {
          title: '4. SÉCURITÉ DES DONNÉES',
          content: 'Nous mettons en œuvre des mesures de sécurité raisonnables pour protéger vos données. Cependant, aucune méthode de transmission ou de stockage n\'est sécurisée à 100 %, et nous ne pouvons garantir une sécurité absolue.'
        },
        rights: {
          title: '5. VOS DROITS',
          content: 'Selon votre emplacement, vous pourriez avoir le droit de :',
          items: [
            'Accéder, mettre à jour ou supprimer vos informations personnelles.',
            'Vous désabonner des communications marketing.',
            'Demander une copie des données que nous détenons sur vous.'
          ]
        },
        thirdParty: {
          title: '6. LIENS TIERS',
          content: 'Notre site Web peut contenir des liens vers des sites externes. Nous ne sommes pas responsables des pratiques de confidentialité ou du contenu de ces sites.'
        },
        updates: {
          title: '7. MISES À JOUR DE CETTE POLITIQUE',
          content: 'Nous pouvons mettre à jour cette politique de confidentialité de temps à autre. Les modifications seront publiées sur cette page avec la date d\'entrée en vigueur mise à jour.'
        },
        contact: {
          title: '8. NOUS CONTACTER',
          content: 'Si vous avez des questions sur cette politique de confidentialité, veuillez nous contacter à :',
          company: 'RM12 Automatisations IA',
          email: 'Courriel : alexandre@rm12.ca',
          location: 'Emplacement : Québec, Canada'
        }
      }
    },
    terms: {
      title: 'CONDITIONS D\'UTILISATION',
      effectiveDate: 'DATE D\'ENTRÉE EN VIGUEUR : 1ER OCTOBRE 2025',
      backButton: 'RETOUR À LA PAGE D\'ACCUEIL',
      sections: {
        acceptance: {
          title: '1. ACCEPTATION DES CONDITIONS',
          content: 'En accédant à ce site Web ou en utilisant nos services, vous acceptez ces conditions d\'utilisation et notre politique de confidentialité. Si vous n\'êtes pas d\'accord, vous ne pouvez pas utiliser notre site Web ou nos services.'
        },
        services: {
          title: '2. SERVICES FOURNIS',
          content: 'RM12 fournit des services d\'automatisation IA, incluant mais sans s\'y limiter :',
          items: [
            'Capture de prospects et intégration CRM',
            'Gestion des tickets de support client',
            'Solutions de prise de rendez-vous'
          ],
          note: 'Nous pouvons mettre à jour ou modifier nos services à tout moment sans préavis.'
        },
        use: {
          title: '3. UTILISATION DU SITE WEB',
          content: 'Vous acceptez de ne pas utiliser notre site Web ou nos services pour :',
          items: [
            'Tout but illégal',
            'Tenter d\'obtenir un accès non autorisé à nos systèmes',
            'Interférer avec la sécurité ou les performances du site Web'
          ]
        },
        intellectual: {
          title: '4. PROPRIÉTÉ INTELLECTUELLE',
          content: 'Tout le contenu de ce site Web, y compris le texte, les graphiques, les logos et les logiciels, est la propriété de RM12 et protégé par les lois sur la propriété intellectuelle. Vous ne pouvez pas copier, distribuer ou exploiter tout contenu sans consentement écrit préalable.'
        },
        payment: {
          title: '5. PAIEMENT ET ABONNEMENTS',
          content: 'Si vous achetez des services de RM12, vous acceptez de fournir des informations de facturation exactes. Les paiements doivent être effectués en totalité avant la livraison des services, sauf accord contraire par écrit.'
        },
        liability: {
          title: '6. LIMITATION DE RESPONSABILITÉ',
          content: 'RM12 n\'est pas responsable des dommages découlant de l\'utilisation ou de l\'incapacité d\'utiliser nos services, y compris les dommages indirects, accessoires ou consécutifs.'
        },
        warranties: {
          title: '7. EXCLUSION DE GARANTIES',
          content: 'Nos services sont fournis "tels quels" et "selon la disponibilité". Nous ne donnons aucune garantie, expresse ou implicite, concernant les performances, l\'exactitude ou la fiabilité de nos services.'
        },
        termination: {
          title: '8. RÉSILIATION',
          content: 'Nous nous réservons le droit de suspendre ou de résilier votre accès à notre site Web ou à nos services à notre seule discrétion, sans préavis, si vous violez ces conditions d\'utilisation.'
        },
        governing: {
          title: '9. LOI APPLICABLE',
          content: 'Ces conditions d\'utilisation sont régies par les lois du Québec, Canada, sans égard à ses principes de conflit de lois.'
        },
        changes: {
          title: '10. MODIFICATIONS DES CONDITIONS',
          content: 'Nous pouvons mettre à jour ces conditions d\'utilisation de temps à autre. Tout changement sera publié sur cette page avec une date d\'entrée en vigueur mise à jour.'
        },
        contact: {
          title: '11. NOUS CONTACTER',
          content: 'Si vous avez des questions sur ces conditions, veuillez nous contacter à :',
          email: '📧 alexandre@rm12.ca'
        }
      }
    }
  }
};