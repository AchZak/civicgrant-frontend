import { DemoState } from './demo-state';

// The backend's demo data (R__demo_data.sql), plus a draft and an organisation to look up.
export const demoData: DemoState = {
  fundingCalls: [
    {
      id: 'c0000000-0000-4000-8000-000000000001',
      reference: 'ERF-2026',
      title: {
        nl: 'Lokaal erfgoed bewaren en delen 2026',
        fr: 'Préserver et partager le patrimoine local 2026',
      },
      purpose: {
        nl: 'Verenigingen en stichtingen bewaren een groot deel van ons lokale erfgoed: archieven, fotocollecties, verhalen en ambachten. Vaak ontbreekt het geld om dat erfgoed te beschermen en aan het publiek te tonen.\n\nDeze oproep betaalt onder meer digitalisering, restauratie, veilige bewaring, tentoonstellingen en wandelroutes.',
        fr: 'Les associations et les fondations conservent une grande partie de notre patrimoine local : archives, collections de photos, récits et savoir-faire. Elles manquent souvent de moyens pour le protéger et le montrer au public.\n\nCet appel finance notamment la numérisation, la restauration, la conservation, les expositions et les parcours.',
      },
      conditions: [
        {
          id: 'e0000000-0000-4000-8000-000000010001',
          text: {
            nl: 'Het project bewaart of ontsluit bestaand erfgoed in België.',
            fr: 'Le projet préserve un patrimoine existant en Belgique ou le rend accessible.',
          },
        },
        {
          id: 'e0000000-0000-4000-8000-000000010002',
          text: {
            nl: 'Minstens vijf vrijwilligers werken actief mee.',
            fr: 'Au moins cinq bénévoles participent activement au projet.',
          },
        },
        {
          id: 'e0000000-0000-4000-8000-000000010003',
          text: {
            nl: 'Het resultaat blijft minstens drie jaar gratis toegankelijk voor het publiek.',
            fr: 'Le résultat reste accessible gratuitement au public pendant au moins trois ans.',
          },
        },
        {
          id: 'e0000000-0000-4000-8000-000000010004',
          text: {
            nl: 'Het project is klaar binnen achttien maanden na de beslissing.',
            fr: 'Le projet est terminé dans les dix-huit mois qui suivent la décision.',
          },
        },
        {
          id: 'e0000000-0000-4000-8000-000000010005',
          text: {
            nl: 'Geen andere subsidie dekt dezelfde kosten.',
            fr: 'Aucune autre subvention ne couvre les mêmes coûts.',
          },
        },
      ],
      opensAt: '2026-03-31T22:00:00Z',
      closesAt: '2026-10-31T23:00:00Z',
      totalBudget: 120000,
      committedBudget: 39500,
      remainingBudget: 80500,
      maxAmountPerApplication: 25000,
    },
    {
      id: 'c0000000-0000-4000-8000-000000000002',
      reference: 'CUL-2026',
      title: {
        nl: 'Cultuur voor bezoekers met een beperking 2026',
        fr: 'La culture accessible aux personnes handicapées 2026',
      },
      purpose: {
        nl: 'Wie slecht hoort, slecht ziet of snel overprikkeld raakt, blijft vaak weg uit theaters, concertzalen en musea. Deze oproep maakt voorstellingen en tentoonstellingen ook voor hen toegankelijk.\n\nDe subsidie betaalt onder meer gebarentolken, audiodescriptie, ringleidingen en prikkelarme voorstellingen.',
        fr: "Les personnes malentendantes, malvoyantes ou sensibles aux stimulations restent souvent à l'écart des théâtres, des salles de concert et des musées. Cet appel leur rend les spectacles et les expositions accessibles.\n\nLa subvention finance notamment des interprètes en langue des signes, l'audiodescription, des boucles magnétiques et des représentations adaptées.",
      },
      conditions: [
        {
          id: 'e0000000-0000-4000-8000-000000020001',
          text: {
            nl: 'De voorstelling of tentoonstelling is open voor het publiek in België.',
            fr: "Le spectacle ou l'exposition est ouvert au public en Belgique.",
          },
        },
        {
          id: 'e0000000-0000-4000-8000-000000020002',
          text: {
            nl: 'De aanpassingen komen personen met een beperking rechtstreeks ten goede.',
            fr: 'Les aménagements profitent directement aux personnes en situation de handicap.',
          },
        },
        {
          id: 'e0000000-0000-4000-8000-000000020003',
          text: {
            nl: 'Personen met een beperking denken mee over de aanpak en testen die vooraf.',
            fr: 'Des personnes en situation de handicap participent à la préparation et testent les aménagements.',
          },
        },
        {
          id: 'e0000000-0000-4000-8000-000000020004',
          text: {
            nl: 'Bezoekers met een beperking betalen niet meer dan andere bezoekers.',
            fr: 'Les visiteurs en situation de handicap ne paient pas plus que les autres.',
          },
        },
        {
          id: 'e0000000-0000-4000-8000-000000020005',
          text: {
            nl: 'Geen andere subsidie dekt dezelfde kosten.',
            fr: 'Aucune autre subvention ne couvre les mêmes coûts.',
          },
        },
      ],
      opensAt: '2026-04-30T22:00:00Z',
      closesAt: '2028-03-31T22:00:00Z',
      totalBudget: 75000,
      committedBudget: 75000,
      remainingBudget: 0,
      maxAmountPerApplication: 25000,
    },
    {
      id: 'c0000000-0000-4000-8000-000000000003',
      reference: 'ENE-2026',
      title: {
        nl: 'Energiezuinige gebouwen voor verenigingen 2026-2028',
        fr: 'Des bâtiments associatifs économes en énergie 2026-2028',
      },
      purpose: {
        nl: 'Veel verenigingen werken in oude gebouwen met hoge energiekosten. Deze oproep helpt hen om minder energie te verbruiken, zodat er meer geld overblijft voor hun werking.\n\nDe subsidie betaalt onder meer isolatie, hoogrendementsglas, warmtepompen, ventilatie, zonnepanelen en ledverlichting.',
        fr: "De nombreuses associations occupent des bâtiments anciens dont les factures d'énergie sont élevées. Cet appel les aide à consommer moins, afin de libérer des moyens pour leurs activités.\n\nLa subvention finance notamment l'isolation, le vitrage à haut rendement, les pompes à chaleur, la ventilation, les panneaux solaires et l'éclairage LED.",
      },
      conditions: [
        {
          id: 'e0000000-0000-4000-8000-000000030001',
          text: {
            nl: 'Het gebouw ligt in België en de vereniging gebruikt het voor haar werking.',
            fr: "Le bâtiment est situé en Belgique et l'association l'utilise pour ses activités.",
          },
        },
        {
          id: 'e0000000-0000-4000-8000-000000030002',
          text: {
            nl: 'De vereniging is eigenaar of mag het gebouw nog minstens vijf jaar gebruiken.',
            fr: "L'association est propriétaire du bâtiment ou peut encore l'occuper au moins cinq ans.",
          },
        },
        {
          id: 'e0000000-0000-4000-8000-000000030003',
          text: {
            nl: 'De werken zijn nog niet begonnen wanneer de aanvraag wordt ingediend.',
            fr: "Les travaux n'ont pas commencé au moment de l'introduction de la demande.",
          },
        },
        {
          id: 'e0000000-0000-4000-8000-000000030004',
          text: {
            nl: 'Een energieaudit of een offerte onderbouwt de verwachte besparing.',
            fr: "Un audit énergétique ou un devis étaye l'économie attendue.",
          },
        },
        {
          id: 'e0000000-0000-4000-8000-000000030005',
          text: {
            nl: 'Geen andere subsidie dekt dezelfde kosten.',
            fr: 'Aucune autre subvention ne couvre les mêmes coûts.',
          },
        },
      ],
      opensAt: '2026-08-31T22:00:00Z',
      closesAt: '2028-12-31T23:00:00Z',
      totalBudget: 500000,
      committedBudget: 45000,
      remainingBudget: 455000,
      maxAmountPerApplication: 50000,
    },
    {
      id: 'c0000000-0000-4000-8000-000000000004',
      reference: 'DIG-2026',
      title: {
        nl: 'Digitale hulp in de buurt 2026-2027',
        fr: 'Aide numérique de proximité 2026-2027',
      },
      purpose: {
        nl: 'Bankieren, een afspraak maken bij de dokter of een attest aanvragen gebeurt steeds vaker online. Deze oproep steunt organisaties die mensen helpen voor wie dat niet vanzelf gaat.\n\nDe subsidie betaalt onder meer persoonlijke begeleiding, computerlessen, de opleiding van vrijwilligers en toestellen om uit te lenen.',
        fr: "Les opérations bancaires, les rendez-vous médicaux et les demandes d'attestation se font de plus en plus souvent en ligne. Cet appel soutient les organisations qui aident les personnes pour qui cela ne va pas de soi.\n\nLa subvention finance notamment l'accompagnement individuel, les cours d'informatique, la formation de bénévoles et le prêt d'appareils.",
      },
      conditions: [
        {
          id: 'e0000000-0000-4000-8000-000000040001',
          text: {
            nl: 'De deelname is gratis.',
            fr: 'La participation est gratuite.',
          },
        },
        {
          id: 'e0000000-0000-4000-8000-000000040002',
          text: {
            nl: 'Het project richt zich op mensen met weinig digitale vaardigheden of zonder eigen toestel.',
            fr: "Le projet s'adresse à des personnes peu à l'aise avec le numérique ou sans appareil.",
          },
        },
        {
          id: 'e0000000-0000-4000-8000-000000040003',
          text: {
            nl: 'Deelnemers krijgen ter plaatse hulp, minstens zes maanden lang.',
            fr: 'Les participants reçoivent une aide sur place pendant au moins six mois.',
          },
        },
        {
          id: 'e0000000-0000-4000-8000-000000040004',
          text: {
            nl: 'De begeleiders zijn opgeleid en gaan vertrouwelijk om met persoonlijke gegevens.',
            fr: 'Les accompagnateurs sont formés et traitent les données personnelles de manière confidentielle.',
          },
        },
        {
          id: 'e0000000-0000-4000-8000-000000040005',
          text: {
            nl: 'Geen andere subsidie dekt dezelfde kosten.',
            fr: 'Aucune autre subvention ne couvre les mêmes coûts.',
          },
        },
      ],
      opensAt: '2026-09-30T22:00:00Z',
      closesAt: '2027-12-31T23:00:00Z',
      totalBudget: 240000,
      committedBudget: 30000,
      remainingBudget: 210000,
      maxAmountPerApplication: 30000,
    },
    {
      id: 'c0000000-0000-4000-8000-000000000005',
      reference: 'JWZ-2028',
      title: {
        nl: 'Mentaal welzijn van jongeren 2028',
        fr: 'Bien-être mental des jeunes 2028',
      },
      purpose: {
        nl: 'Jongeren die het moeilijk hebben, zoeken niet altijd de weg naar professionele hulp. Deze oproep steunt plekken waar ze met hun verhaal terechtkunnen, dicht bij huis en zonder wachtlijst.\n\nDe subsidie betaalt onder meer inloopmomenten, groepsgesprekken, een chatlijn en de opleiding van jeugdwerkers.',
        fr: "Les jeunes en difficulté ne trouvent pas toujours le chemin vers une aide professionnelle. Cet appel soutient des lieux où ils peuvent se confier, près de chez eux et sans liste d'attente.\n\nLa subvention finance notamment des permanences, des groupes de parole, une ligne de chat et la formation d'animateurs.",
      },
      conditions: [
        {
          id: 'e0000000-0000-4000-8000-000000050001',
          text: {
            nl: 'De deelnemers zijn tussen 12 en 25 jaar oud.',
            fr: 'Les participants ont entre 12 et 25 ans.',
          },
        },
        {
          id: 'e0000000-0000-4000-8000-000000050002',
          text: {
            nl: 'De deelname is gratis en vraagt geen doorverwijzing.',
            fr: "La participation est gratuite et ne nécessite pas d'orientation préalable.",
          },
        },
        {
          id: 'e0000000-0000-4000-8000-000000050003',
          text: {
            nl: 'Een erkende welzijns- of gezondheidsorganisatie is partner van het project.',
            fr: 'Une organisation agréée du secteur du bien-être ou de la santé est partenaire du projet.',
          },
        },
        {
          id: 'e0000000-0000-4000-8000-000000050004',
          text: {
            nl: 'Wie met minderjarigen werkt, legt een uittreksel uit het strafregister voor.',
            fr: 'Toute personne qui travaille avec des mineurs présente un extrait de casier judiciaire.',
          },
        },
        {
          id: 'e0000000-0000-4000-8000-000000050005',
          text: {
            nl: 'Geen andere subsidie dekt dezelfde kosten.',
            fr: 'Aucune autre subvention ne couvre les mêmes coûts.',
          },
        },
      ],
      opensAt: '2028-02-29T23:00:00Z',
      closesAt: '2028-10-31T23:00:00Z',
      totalBudget: 300000,
      committedBudget: 0,
      remainingBudget: 300000,
      maxAmountPerApplication: 40000,
    },
  ],
  organisations: [
    {
      id: 'b0000000-0000-4000-8000-000000000001',
      enterpriseNumber: '0911042707',
      name: 'Heemkring De Drie Molens',
      legalForm: 'VZW_ASBL',
    },
    {
      id: 'b0000000-0000-4000-8000-000000000002',
      enterpriseNumber: '0912035867',
      name: 'Fondation Mémoire Ouvrière',
      legalForm: 'FOUNDATION',
    },
    {
      id: 'b0000000-0000-4000-8000-000000000003',
      enterpriseNumber: '0913028633',
      name: 'Theatergezelschap Zonder Drempel',
      legalForm: 'VZW_ASBL',
    },
    {
      id: 'b0000000-0000-4000-8000-000000000004',
      enterpriseNumber: '0914071976',
      name: 'Centre culturel La Passerelle',
      legalForm: 'VZW_ASBL',
    },
    {
      id: 'b0000000-0000-4000-8000-000000000005',
      enterpriseNumber: '0915064346',
      name: 'Jeugdhuis Het Baken',
      legalForm: 'VZW_ASBL',
    },
    {
      id: 'b0000000-0000-4000-8000-000000000006',
      enterpriseNumber: '0916057211',
      name: 'Stichting Toegankelijk Podium',
      legalForm: 'FOUNDATION',
    },
    {
      id: 'b0000000-0000-4000-8000-000000000007',
      enterpriseNumber: '0917083134',
      name: 'Buurthuis De Linde',
      legalForm: 'VZW_ASBL',
    },
    {
      id: 'b0000000-0000-4000-8000-000000000008',
      enterpriseNumber: '0918096486',
      name: 'Digiwijzer Rivierenland',
      legalForm: 'VZW_ASBL',
    },
    {
      id: 'b0000000-0000-4000-8000-000000000009',
      enterpriseNumber: '0919021550',
      name: 'Maison de quartier Les Tilleuls',
      legalForm: 'VZW_ASBL',
    },
    {
      id: 'b0000000-0000-4000-8000-000000000010',
      enterpriseNumber: '0921038754',
      name: 'Atelier numérique du Canal',
      legalForm: 'VZW_ASBL',
    },
    {
      id: 'b0000000-0000-4000-8000-000000000011',
      enterpriseNumber: '0922049633',
      name: 'European Network for Digital Skills',
      legalForm: 'IVZW_AISBL',
    },
    {
      id: 'b0000000-0000-4000-8000-000000000012',
      enterpriseNumber: '0123456749',
      name: 'Buurtcomité De Kastanje',
      legalForm: 'VZW_ASBL',
    },
  ],
  applications: [
    {
      application: {
        id: 'a0000000-0000-4000-8000-000000000001',
        reference: 'CG-2026-000001',
        fundingCallId: 'c0000000-0000-4000-8000-000000000001',
        organisationId: 'b0000000-0000-4000-8000-000000000001',
        ownApplication: false,
        status: 'APPROVED',
        proposal: {
          title: 'Het dorpsarchief en de fotocollectie digitaliseren',
          description:
            "Waarom: De heemkring bewaart ongeveer 6.200 foto's, prentkaarten en parochieregisters uit de periode 1880-1975. Een deel is door vocht aangetast en alles is alleen op afspraak te bekijken.\n\nWat we doen: We scannen de volledige collectie en beschrijven elk stuk samen met oudere dorpsbewoners. Acht vrijwilligers volgen vooraf een opleiding over het hanteren van kwetsbaar materiaal.\n\nResultaat: Na twaalf maanden staat de hele collectie op een gratis beeldbank, die we minstens drie jaar online houden. De originelen liggen veilig in zuurvrije dozen.",
          requestedAmount: 18500,
          totalProjectBudget: 26000,
          language: 'NL',
        },
        documents: [
          {
            id: 'd0000000-0000-4000-8000-000000000101',
            fileName: 'projectbegroting.pdf',
            sizeInBytes: 45273,
            uploadedAt: '2026-05-12T13:28:00Z',
          },
        ],
        submittedAt: '2026-05-12T13:40:00Z',
        createdAt: '2026-04-20T09:12:00Z',
        updatedAt: '2026-06-16T12:05:00Z',
      },
      assessment: {
        conditionChecks: [
          {
            conditionId: 'e0000000-0000-4000-8000-000000010001',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000010002',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000010003',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000010004',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000010005',
            met: true,
          },
        ],
        eligible: true,
        recommendation: 'APPROVE',
        proposedAmount: 18500,
        comment:
          'Unieke collectie met een aantoonbaar risico op verlies. De planning is realistisch en de beeldbank blijft na het project gratis raadpleegbaar. De heemkring brengt zelf bijna 30 % van de kosten in.',
        assessedAt: '2026-06-02T08:50:00Z',
      },
      decision: {
        outcome: 'APPROVED',
        grantedAmount: 18500,
        motivation:
          'Het project voldoet aan alle voorwaarden van de oproep. Het behoedt een kwetsbare collectie voor verlies en maakt ze gratis toegankelijk voor het publiek. De begroting is gedetailleerd en in verhouding tot het resultaat. Het gevraagde bedrag wordt volledig toegekend.',
        decidedAt: '2026-06-16T12:05:00Z',
      },
      history: [
        {
          step: 'CREATED',
          occurredAt: '2026-04-20T09:12:00Z',
        },
        {
          step: 'SUBMITTED',
          occurredAt: '2026-05-12T13:40:00Z',
        },
        {
          step: 'RECEIPT_EMAILED',
          occurredAt: '2026-05-12T13:40:04Z',
        },
        {
          step: 'ASSESSED',
          occurredAt: '2026-06-02T08:50:00Z',
        },
        {
          step: 'APPROVED',
          occurredAt: '2026-06-16T12:05:00Z',
        },
        {
          step: 'DECISION_EMAILED',
          occurredAt: '2026-06-16T12:05:04Z',
        },
      ],
    },
    {
      application: {
        id: 'a0000000-0000-4000-8000-000000000002',
        reference: 'CG-2026-000002',
        fundingCallId: 'c0000000-0000-4000-8000-000000000001',
        organisationId: 'b0000000-0000-4000-8000-000000000002',
        ownApplication: false,
        status: 'APPROVED',
        proposal: {
          title: "Un parcours sonore avec les témoignages d'anciens mineurs",
          description:
            "Pourquoi : La fondation a recueilli quarante témoignages d'anciens mineurs et de leurs familles. Ces enregistrements ne sont aujourd'hui consultables que dans nos bureaux.\n\nCe que nous faisons : Neuf bénévoles et un ingénieur du son en tirent un parcours de douze étapes le long de l'ancien charbonnage. Une version avec transcription est prévue pour les visiteurs malentendants.\n\nRésultat : Dès l'été 2027, chacun peut suivre le parcours gratuitement, avec son téléphone ou un lecteur prêté sur place. Il reste ouvert au moins cinq ans.",
          requestedAmount: 24000,
          totalProjectBudget: 38500,
          language: 'FR',
        },
        documents: [
          {
            id: 'd0000000-0000-4000-8000-000000000201',
            fileName: 'budget-du-projet.pdf',
            sizeInBytes: 45273,
            uploadedAt: '2026-05-28T14:03:00Z',
          },
        ],
        submittedAt: '2026-05-28T14:15:00Z',
        createdAt: '2026-05-06T08:30:00Z',
        updatedAt: '2026-07-02T13:30:00Z',
      },
      assessment: {
        conditionChecks: [
          {
            conditionId: 'e0000000-0000-4000-8000-000000010001',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000010002',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000010003',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000010004',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000010005',
            met: true,
          },
        ],
        eligible: true,
        recommendation: 'APPROVE',
        proposedAmount: 21000,
        comment:
          'Projet de qualité, porté par une équipe de neuf bénévoles. Le poste « bornes et signalisation » dépasse les prix du marché : une réduction de 3 000 euros est proposée.',
        assessedAt: '2026-06-18T09:20:00Z',
      },
      decision: {
        outcome: 'APPROVED',
        grantedAmount: 21000,
        motivation:
          "Le projet remplit toutes les conditions de l'appel et rend accessibles des témoignages uniques. Le montant est ramené à 21 000 euros, car le coût des bornes dépasse les prix habituels pour ce type de matériel. Les autres postes sont acceptés.",
        decidedAt: '2026-07-02T13:30:00Z',
      },
      history: [
        {
          step: 'CREATED',
          occurredAt: '2026-05-06T08:30:00Z',
        },
        {
          step: 'SUBMITTED',
          occurredAt: '2026-05-28T14:15:00Z',
        },
        {
          step: 'RECEIPT_EMAILED',
          occurredAt: '2026-05-28T14:15:04Z',
        },
        {
          step: 'ASSESSED',
          occurredAt: '2026-06-18T09:20:00Z',
        },
        {
          step: 'APPROVED',
          occurredAt: '2026-07-02T13:30:00Z',
        },
        {
          step: 'DECISION_EMAILED',
          occurredAt: '2026-07-02T13:30:04Z',
        },
      ],
    },
    {
      application: {
        id: 'a0000000-0000-4000-8000-000000000003',
        reference: 'CG-2026-000003',
        fundingCallId: 'c0000000-0000-4000-8000-000000000002',
        organisationId: 'b0000000-0000-4000-8000-000000000003',
        ownApplication: false,
        status: 'APPROVED',
        proposal: {
          title: 'Twaalf theatervoorstellingen met een tolk Vlaamse Gebarentaal',
          description:
            'Waarom: Van de zestig voorstellingen die we per seizoen spelen, is er vandaag geen enkele getolkt. Dove toeschouwers kunnen dus nergens terecht.\n\nWat we doen: We spelen twaalf voorstellingen met twee tolken Vlaamse Gebarentaal, die deel uitmaken van de regie en niet aan de rand van het podium staan. Zes dove toeschouwers kiezen mee de stukken en wonen de repetities bij.\n\nResultaat: In het seizoen 2026-2027 bereiken we naar schatting 700 dove en slechthorende bezoekers, voor dezelfde ticketprijs als iedereen.',
          requestedAmount: 25000,
          totalProjectBudget: 41000,
          language: 'NL',
        },
        documents: [
          {
            id: 'd0000000-0000-4000-8000-000000000301',
            fileName: 'projectbegroting.pdf',
            sizeInBytes: 45273,
            uploadedAt: '2026-06-04T09:13:00Z',
          },
        ],
        submittedAt: '2026-06-04T09:25:00Z',
        createdAt: '2026-05-18T10:05:00Z',
        updatedAt: '2026-07-09T08:45:00Z',
      },
      assessment: {
        conditionChecks: [
          {
            conditionId: 'e0000000-0000-4000-8000-000000020001',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000020002',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000020003',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000020004',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000020005',
            met: true,
          },
        ],
        eligible: true,
        recommendation: 'APPROVE',
        proposedAmount: 25000,
        comment:
          'Sterk voorstel: de tolken zitten in de regie en dove toeschouwers beslissen mee. Het bereik is goed onderbouwd met cijfers van twee eerdere proefvoorstellingen.',
        assessedAt: '2026-06-25T11:10:00Z',
      },
      decision: {
        outcome: 'APPROVED',
        grantedAmount: 25000,
        motivation:
          'Het project maakt een volledig aanbod toegankelijk in plaats van een enkele voorstelling, en betrekt dove toeschouwers vanaf het begin. De voorwaarden zijn vervuld en de kosten zijn redelijk. Het gevraagde bedrag wordt toegekend.',
        decidedAt: '2026-07-09T08:45:00Z',
      },
      history: [
        {
          step: 'CREATED',
          occurredAt: '2026-05-18T10:05:00Z',
        },
        {
          step: 'SUBMITTED',
          occurredAt: '2026-06-04T09:25:00Z',
        },
        {
          step: 'RECEIPT_EMAILED',
          occurredAt: '2026-06-04T09:25:04Z',
        },
        {
          step: 'ASSESSED',
          occurredAt: '2026-06-25T11:10:00Z',
        },
        {
          step: 'APPROVED',
          occurredAt: '2026-07-09T08:45:00Z',
        },
        {
          step: 'DECISION_EMAILED',
          occurredAt: '2026-07-09T08:45:04Z',
        },
      ],
    },
    {
      application: {
        id: 'a0000000-0000-4000-8000-000000000004',
        reference: 'CG-2026-000004',
        fundingCallId: 'c0000000-0000-4000-8000-000000000002',
        organisationId: 'b0000000-0000-4000-8000-000000000004',
        ownApplication: false,
        status: 'APPROVED',
        proposal: {
          title: 'Dix spectacles avec audiodescription pour les personnes malvoyantes',
          description:
            "Pourquoi : Le centre culturel accueille chaque année quelque 4 500 spectateurs. Pour les personnes aveugles ou malvoyantes, aucun spectacle n'est actuellement décrit.\n\nCe que nous faisons : Nous proposons l'audiodescription en direct pour dix spectacles, avec une visite tactile du décor avant chaque représentation. Deux descripteurs se forment avec un groupe test de spectateurs malvoyants.\n\nRésultat : D'ici juin 2027, quelque 300 spectateurs malvoyants assistent à un spectacle au tarif habituel. Le matériel est ensuite prêté à d'autres salles de la région.",
          requestedAmount: 25000,
          totalProjectBudget: 34000,
          language: 'FR',
        },
        documents: [
          {
            id: 'd0000000-0000-4000-8000-000000000401',
            fileName: 'budget-du-projet.pdf',
            sizeInBytes: 45273,
            uploadedAt: '2026-07-07T08:43:00Z',
          },
        ],
        submittedAt: '2026-07-07T08:55:00Z',
        createdAt: '2026-06-15T12:40:00Z',
        updatedAt: '2026-09-03T12:20:00Z',
      },
      assessment: {
        conditionChecks: [
          {
            conditionId: 'e0000000-0000-4000-8000-000000020001',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000020002',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000020003',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000020004',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000020005',
            met: true,
          },
        ],
        eligible: true,
        recommendation: 'APPROVE',
        proposedAmount: 25000,
        comment:
          "Le matériel servira au-delà du projet et sera prêté à d'autres salles de la région. Budget clair, partenariat solide avec les spectateurs concernés.",
        assessedAt: '2026-08-20T09:35:00Z',
      },
      decision: {
        outcome: 'APPROVED',
        grantedAmount: 25000,
        motivation:
          "Toutes les conditions sont remplies. Le projet touche un public qui n'a aujourd'hui aucune offre dans la région et le matériel acquis restera utilisé après le projet. Le montant demandé est octroyé dans son intégralité.",
        decidedAt: '2026-09-03T12:20:00Z',
      },
      history: [
        {
          step: 'CREATED',
          occurredAt: '2026-06-15T12:40:00Z',
        },
        {
          step: 'SUBMITTED',
          occurredAt: '2026-07-07T08:55:00Z',
        },
        {
          step: 'RECEIPT_EMAILED',
          occurredAt: '2026-07-07T08:55:04Z',
        },
        {
          step: 'ASSESSED',
          occurredAt: '2026-08-20T09:35:00Z',
        },
        {
          step: 'APPROVED',
          occurredAt: '2026-09-03T12:20:00Z',
        },
        {
          step: 'DECISION_EMAILED',
          occurredAt: '2026-09-03T12:20:04Z',
        },
      ],
    },
    {
      application: {
        id: 'a0000000-0000-4000-8000-000000000005',
        reference: 'CG-2026-000005',
        fundingCallId: 'c0000000-0000-4000-8000-000000000001',
        organisationId: 'b0000000-0000-4000-8000-000000000005',
        ownApplication: true,
        status: 'REJECTED',
        proposal: {
          title: 'Vier nieuwe muurschilderingen langs het jaagpad',
          description:
            'Waarom: Jongeren hebben weinig plekken waar ze hun werk aan de hele gemeente kunnen tonen.\n\nWat we doen: Twaalf jongeren ontwerpen samen met een kunstenaar vier nieuwe muurschilderingen langs het jaagpad, over hun toekomstbeeld van de gemeente.\n\nResultaat: In de lente van 2027 kan de buurt de werken ontdekken op een gratis openluchtfeest. Ze blijven minstens vijf jaar te zien.',
          requestedAmount: 8000,
          totalProjectBudget: 10500,
          language: 'NL',
        },
        documents: [
          {
            id: 'd0000000-0000-4000-8000-000000000501',
            fileName: 'projectbegroting.pdf',
            sizeInBytes: 45273,
            uploadedAt: '2026-09-03T14:58:00Z',
          },
        ],
        submittedAt: '2026-09-03T15:10:00Z',
        createdAt: '2026-08-24T13:00:00Z',
        updatedAt: '2026-10-06T09:40:00Z',
      },
      assessment: {
        conditionChecks: [
          {
            conditionId: 'e0000000-0000-4000-8000-000000010001',
            met: false,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000010002',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000010003',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000010004',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000010005',
            met: true,
          },
        ],
        eligible: false,
        recommendation: 'REJECT',
        comment:
          'Mooi jongerenproject, maar het gaat om nieuw werk en niet om het bewaren of ontsluiten van bestaand erfgoed. De eerste voorwaarde van de oproep is dus niet vervuld.',
        assessedAt: '2026-09-22T10:15:00Z',
      },
      decision: {
        outcome: 'REJECTED',
        rejectionGround: 'INELIGIBLE',
        motivation:
          'De oproep steunt projecten die bestaand erfgoed bewaren of ontsluiten. De aanvraag betreft nieuwe muurschilderingen zonder band met bestaand erfgoed, zodat de eerste voorwaarde niet vervuld is. De aanvraag kan daarom niet worden goedgekeurd, los van de waarde van het project voor de jongeren.',
        decidedAt: '2026-10-06T09:40:00Z',
      },
      history: [
        {
          step: 'CREATED',
          occurredAt: '2026-08-24T13:00:00Z',
        },
        {
          step: 'SUBMITTED',
          occurredAt: '2026-09-03T15:10:00Z',
        },
        {
          step: 'RECEIPT_EMAILED',
          occurredAt: '2026-09-03T15:10:04Z',
        },
        {
          step: 'ASSESSED',
          occurredAt: '2026-09-22T10:15:00Z',
        },
        {
          step: 'REJECTED',
          occurredAt: '2026-10-06T09:40:00Z',
        },
        {
          step: 'DECISION_EMAILED',
          occurredAt: '2026-10-06T09:40:04Z',
        },
      ],
    },
    {
      application: {
        id: 'a0000000-0000-4000-8000-000000000006',
        reference: 'CG-2026-000006',
        fundingCallId: 'c0000000-0000-4000-8000-000000000002',
        organisationId: 'b0000000-0000-4000-8000-000000000006',
        ownApplication: false,
        status: 'APPROVED',
        proposal: {
          title: 'Mobiele ringleidingen voor slechthorenden in kleine concertzalen',
          description:
            'Waarom: Kleine zalen hebben zelden een ringleiding, waardoor mensen met een hoorapparaat vooral lawaai horen.\n\nWat we doen: Wij kopen twee mobiele ringleidingen en lenen ze gratis uit aan concertzalen met minder dan driehonderd plaatsen. Een technicus helpt bij de eerste opstelling en leidt de zaalploeg op. Slechthorende bezoekers testen het geluid vooraf.\n\nResultaat: In het eerste jaar zijn veertig concerten in negen zalen goed te volgen met een hoorapparaat.',
          requestedAmount: 25000,
          totalProjectBudget: 32500,
          language: 'NL',
        },
        documents: [
          {
            id: 'd0000000-0000-4000-8000-000000000601',
            fileName: 'projectbegroting.pdf',
            sizeInBytes: 45273,
            uploadedAt: '2026-09-17T11:18:00Z',
          },
        ],
        submittedAt: '2026-09-17T11:30:00Z',
        createdAt: '2026-08-31T07:50:00Z',
        updatedAt: '2026-10-22T13:50:00Z',
      },
      assessment: {
        conditionChecks: [
          {
            conditionId: 'e0000000-0000-4000-8000-000000020001',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000020002',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000020003',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000020004',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000020005',
            met: true,
          },
        ],
        eligible: true,
        recommendation: 'APPROVE',
        proposedAmount: 25000,
        comment:
          'Het uitleensysteem bereikt veel zalen met een beperkt budget. Negen zalen hebben al schriftelijk toegezegd.',
        assessedAt: '2026-10-08T08:25:00Z',
      },
      decision: {
        outcome: 'APPROVED',
        grantedAmount: 25000,
        motivation:
          'Met een beperkte investering worden veel kleine zalen toegankelijk voor slechthorende bezoekers. De voorwaarden zijn vervuld en negen zalen hebben hun medewerking bevestigd. Het gevraagde bedrag wordt toegekend. Daarmee is het budget van deze oproep volledig besteed.',
        decidedAt: '2026-10-22T13:50:00Z',
      },
      history: [
        {
          step: 'CREATED',
          occurredAt: '2026-08-31T07:50:00Z',
        },
        {
          step: 'SUBMITTED',
          occurredAt: '2026-09-17T11:30:00Z',
        },
        {
          step: 'RECEIPT_EMAILED',
          occurredAt: '2026-09-17T11:30:04Z',
        },
        {
          step: 'ASSESSED',
          occurredAt: '2026-10-08T08:25:00Z',
        },
        {
          step: 'APPROVED',
          occurredAt: '2026-10-22T13:50:00Z',
        },
        {
          step: 'DECISION_EMAILED',
          occurredAt: '2026-10-22T13:50:04Z',
        },
      ],
    },
    {
      application: {
        id: 'a0000000-0000-4000-8000-000000000007',
        reference: 'CG-2026-000007',
        fundingCallId: 'c0000000-0000-4000-8000-000000000003',
        organisationId: 'b0000000-0000-4000-8000-000000000007',
        ownApplication: true,
        status: 'APPROVED',
        proposal: {
          title: 'Dakisolatie en zonnepanelen voor het buurthuis',
          description:
            'Waarom: Het dak van ons buurthuis uit 1964, waarvan wij eigenaar zijn, is niet geïsoleerd. De energieaudit van juni 2026 toont dat we daarlangs een derde van onze warmte verliezen.\n\nWat we doen: We isoleren het volledige dak (310 m²) en leggen 38 zonnepanelen. De werken gebeuren in de zomer van 2027, wanneer de naschoolse opvang gesloten is.\n\nResultaat: Volgens de audit daalt ons gasverbruik met 34 % en wekken we 60 % van onze elektriciteit zelf op. Dat spaart ongeveer 6.400 euro per jaar uit voor de buurtwerking.',
          requestedAmount: 48000,
          totalProjectBudget: 72000,
          language: 'NL',
        },
        documents: [
          {
            id: 'd0000000-0000-4000-8000-000000000701',
            fileName: 'projectbegroting.pdf',
            sizeInBytes: 45273,
            uploadedAt: '2026-09-29T12:33:00Z',
          },
        ],
        submittedAt: '2026-09-29T12:45:00Z',
        createdAt: '2026-09-07T08:20:00Z',
        updatedAt: '2026-11-05T14:10:00Z',
      },
      assessment: {
        conditionChecks: [
          {
            conditionId: 'e0000000-0000-4000-8000-000000030001',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000030002',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000030003',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000030004',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000030005',
            met: true,
          },
        ],
        eligible: true,
        recommendation: 'APPROVE',
        proposedAmount: 45000,
        comment:
          'De besparing is goed onderbouwd met een audit en twee offertes. De kosten van de energieaudit zijn vóór de aanvraag gemaakt en komen niet in aanmerking, vandaar het lagere voorgestelde bedrag.',
        assessedAt: '2026-10-20T09:05:00Z',
      },
      decision: {
        outcome: 'APPROVED',
        grantedAmount: 45000,
        motivation:
          'Het project levert een aantoonbare en blijvende energiebesparing op in een gebouw dat dagelijks gebruikt wordt. Alle voorwaarden zijn vervuld. De energieaudit is uitgevoerd vóór de indiening en komt niet voor subsidie in aanmerking. Er wordt 45.000 euro toegekend.',
        decidedAt: '2026-11-05T14:10:00Z',
      },
      history: [
        {
          step: 'CREATED',
          occurredAt: '2026-09-07T08:20:00Z',
        },
        {
          step: 'SUBMITTED',
          occurredAt: '2026-09-29T12:45:00Z',
        },
        {
          step: 'RECEIPT_EMAILED',
          occurredAt: '2026-09-29T12:45:04Z',
        },
        {
          step: 'ASSESSED',
          occurredAt: '2026-10-20T09:05:00Z',
        },
        {
          step: 'APPROVED',
          occurredAt: '2026-11-05T14:10:00Z',
        },
        {
          step: 'DECISION_EMAILED',
          occurredAt: '2026-11-05T14:10:04Z',
        },
      ],
    },
    {
      application: {
        id: 'a0000000-0000-4000-8000-000000000008',
        reference: 'CG-2026-000008',
        fundingCallId: 'c0000000-0000-4000-8000-000000000002',
        organisationId: 'b0000000-0000-4000-8000-000000000003',
        ownApplication: false,
        status: 'REJECTED',
        proposal: {
          title: 'Prikkelarme familievoorstellingen voor kinderen met autisme',
          description:
            'Waarom: Voor kinderen met autisme is een gewone familievoorstelling vaak te luid en te druk. Hun gezinnen blijven daarom thuis.\n\nWat we doen: We spelen acht voorstellingen met gedempt licht, zachter geluid, minder toeschouwers en een rustruimte. Een oudervereniging test de aanpak vooraf en stelt mee het boekje samen waarmee gezinnen zich thuis voorbereiden.\n\nResultaat: In de lente van 2027 gaan zo 640 kinderen en ouders samen naar het theater, aan de gewone ticketprijs.',
          requestedAmount: 15000,
          totalProjectBudget: 21000,
          language: 'NL',
        },
        documents: [
          {
            id: 'd0000000-0000-4000-8000-000000000801',
            fileName: 'projectbegroting.pdf',
            sizeInBytes: 45273,
            uploadedAt: '2026-10-13T10:08:00Z',
          },
        ],
        submittedAt: '2026-10-13T10:20:00Z',
        createdAt: '2026-09-21T09:30:00Z',
        updatedAt: '2026-11-12T08:35:00Z',
      },
      assessment: {
        conditionChecks: [
          {
            conditionId: 'e0000000-0000-4000-8000-000000020001',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000020002',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000020003',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000020004',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000020005',
            met: true,
          },
        ],
        eligible: true,
        recommendation: 'APPROVE',
        proposedAmount: 15000,
        comment:
          'Inhoudelijk een goed en haalbaar project dat aan alle voorwaarden voldoet. Het budget van de oproep is intussen wel volledig toegekend.',
        assessedAt: '2026-10-29T13:15:00Z',
      },
      decision: {
        outcome: 'REJECTED',
        rejectionGround: 'BUDGET_EXHAUSTED',
        motivation:
          'De aanvraag voldoet aan de voorwaarden en kreeg een gunstig advies. Aanvragen worden behandeld in volgorde van indiening. Het budget van 75.000 euro is op 22 oktober 2026 volledig toegekend aan eerder ingediende aanvragen, zodat er geen middelen meer beschikbaar zijn.',
        decidedAt: '2026-11-12T08:35:00Z',
      },
      history: [
        {
          step: 'CREATED',
          occurredAt: '2026-09-21T09:30:00Z',
        },
        {
          step: 'SUBMITTED',
          occurredAt: '2026-10-13T10:20:00Z',
        },
        {
          step: 'RECEIPT_EMAILED',
          occurredAt: '2026-10-13T10:20:04Z',
        },
        {
          step: 'ASSESSED',
          occurredAt: '2026-10-29T13:15:00Z',
        },
        {
          step: 'REJECTED',
          occurredAt: '2026-11-12T08:35:00Z',
        },
        {
          step: 'DECISION_EMAILED',
          occurredAt: '2026-11-12T08:35:04Z',
        },
      ],
    },
    {
      application: {
        id: 'a0000000-0000-4000-8000-000000000009',
        reference: 'CG-2026-000009',
        fundingCallId: 'c0000000-0000-4000-8000-000000000004',
        organisationId: 'b0000000-0000-4000-8000-000000000008',
        ownApplication: false,
        status: 'APPROVED',
        proposal: {
          title: 'Wekelijkse digitale hulp in vijf dorpsbibliotheken',
          description:
            'Waarom: In vijf dorpen is het laatste bankkantoor gesloten. Wie niet vlot online werkt, kan er nergens meer terecht met een vraag.\n\nWat we doen: Elke week helpen we inwoners in de bibliotheek bij online bankieren, itsme, Mijn Burgerprofiel en doktersafspraken. Wie geen computer heeft, leent een laptop. Twee medewerkers en vijftien opgeleide vrijwilligers begeleiden hen gratis.\n\nResultaat: We helpen naar schatting 900 inwoners in een jaar. De bibliotheken stellen hun ruimte gratis ter beschikking.',
          requestedAmount: 30000,
          totalProjectBudget: 44000,
          language: 'NL',
        },
        documents: [
          {
            id: 'd0000000-0000-4000-8000-000000000901',
            fileName: 'projectbegroting.pdf',
            sizeInBytes: 45273,
            uploadedAt: '2026-10-21T12:18:00Z',
          },
        ],
        submittedAt: '2026-10-21T12:30:00Z',
        createdAt: '2026-10-05T07:45:00Z',
        updatedAt: '2026-11-26T09:15:00Z',
      },
      assessment: {
        conditionChecks: [
          {
            conditionId: 'e0000000-0000-4000-8000-000000040001',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000040002',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000040003',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000040004',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000040005',
            met: true,
          },
        ],
        eligible: true,
        recommendation: 'APPROVE',
        proposedAmount: 30000,
        comment:
          'Het project vult een duidelijke leemte in dorpen zonder bankkantoor. De vijf bibliotheken hebben een samenwerkingsakkoord ondertekend.',
        assessedAt: '2026-11-12T10:40:00Z',
      },
      decision: {
        outcome: 'APPROVED',
        grantedAmount: 30000,
        motivation:
          'Het project bereikt inwoners die door het verdwijnen van loketten de grootste drempel ervaren. De begeleiding is gratis, gebeurt ter plaatse en loopt een volledig jaar. De voorwaarden zijn vervuld en de begroting is evenwichtig. Het gevraagde bedrag wordt toegekend.',
        decidedAt: '2026-11-26T09:15:00Z',
      },
      history: [
        {
          step: 'CREATED',
          occurredAt: '2026-10-05T07:45:00Z',
        },
        {
          step: 'SUBMITTED',
          occurredAt: '2026-10-21T12:30:00Z',
        },
        {
          step: 'RECEIPT_EMAILED',
          occurredAt: '2026-10-21T12:30:04Z',
        },
        {
          step: 'ASSESSED',
          occurredAt: '2026-11-12T10:40:00Z',
        },
        {
          step: 'APPROVED',
          occurredAt: '2026-11-26T09:15:00Z',
        },
        {
          step: 'DECISION_EMAILED',
          occurredAt: '2026-11-26T09:15:04Z',
        },
      ],
    },
    {
      application: {
        id: 'a0000000-0000-4000-8000-000000000010',
        reference: 'CG-2026-000010',
        fundingCallId: 'c0000000-0000-4000-8000-000000000003',
        organisationId: 'b0000000-0000-4000-8000-000000000009',
        ownApplication: false,
        status: 'ASSESSED',
        proposal: {
          title: 'Une pompe à chaleur pour remplacer la chaudière au mazout',
          description:
            "Pourquoi : Notre chaudière au mazout date de 1991 et consomme 9 400 litres par an. Une panne nous a obligés à fermer la maison de quartier pendant onze jours l'hiver dernier. La commune nous met le bâtiment à disposition jusqu'en 2041.\n\nCe que nous faisons : Nous la remplaçons par une pompe à chaleur air-eau et adaptons les radiateurs des trois salles principales. Les travaux ont lieu en juillet et août 2027.\n\nRésultat : L'audit énergétique prévoit une baisse de 62 % des émissions et une économie d'environ 5 800 euros par an, que nous consacrerons à l'école de devoirs.",
          requestedAmount: 50000,
          totalProjectBudget: 83500,
          language: 'FR',
        },
        documents: [
          {
            id: 'd0000000-0000-4000-8000-000000001001',
            fileName: 'budget-du-projet.pdf',
            sizeInBytes: 45273,
            uploadedAt: '2026-11-03T09:38:00Z',
          },
        ],
        submittedAt: '2026-11-03T09:50:00Z',
        createdAt: '2026-10-12T11:25:00Z',
        updatedAt: '2026-12-10T10:30:00Z',
      },
      assessment: {
        conditionChecks: [
          {
            conditionId: 'e0000000-0000-4000-8000-000000030001',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000030002',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000030003',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000030004',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000030005',
            met: true,
          },
        ],
        eligible: true,
        recommendation: 'APPROVE',
        proposedAmount: 50000,
        comment:
          "Dossier complet, avec un audit et trois devis comparables. L'économie attendue est crédible et le risque de fermeture en hiver disparaît. Avis favorable pour le montant demandé.",
        assessedAt: '2026-12-10T10:30:00Z',
      },
      history: [
        {
          step: 'CREATED',
          occurredAt: '2026-10-12T11:25:00Z',
        },
        {
          step: 'SUBMITTED',
          occurredAt: '2026-11-03T09:50:00Z',
        },
        {
          step: 'RECEIPT_EMAILED',
          occurredAt: '2026-11-03T09:50:04Z',
        },
        {
          step: 'ASSESSED',
          occurredAt: '2026-12-10T10:30:00Z',
        },
      ],
    },
    {
      application: {
        id: 'a0000000-0000-4000-8000-000000000011',
        reference: 'CG-2026-000011',
        fundingCallId: 'c0000000-0000-4000-8000-000000000003',
        organisationId: 'b0000000-0000-4000-8000-000000000004',
        ownApplication: false,
        status: 'REJECTED',
        proposal: {
          title: 'Isolation des murs de la salle de spectacle',
          description:
            "Pourquoi : La salle de spectacle, dont nous sommes propriétaires, a été construite en 1972. Ses murs ne sont pas isolés et le chauffage représente notre plus grosse facture.\n\nCe que nous faisons : Nous isolons les quatre façades par l'extérieur, soit 420 m², et remplaçons les portes d'accès.\n\nRésultat : Nous espérons réduire nettement notre consommation de gaz et garder la salle ouverte tout l'hiver.",
          requestedAmount: 41000,
          totalProjectBudget: 58000,
          language: 'FR',
        },
        documents: [
          {
            id: 'd0000000-0000-4000-8000-000000001101',
            fileName: 'budget-du-projet.pdf',
            sizeInBytes: 45273,
            uploadedAt: '2026-10-27T13:08:00Z',
          },
        ],
        submittedAt: '2026-10-27T13:20:00Z',
        informationRequest: {
          question:
            "Votre demande ne contient ni audit énergétique ni devis, alors que l'appel demande de justifier l'économie attendue. Pouvez-vous ajouter l'un de ces documents ?",
          replyBy: '2026-11-17T23:00:00Z',
          requestedAt: '2026-11-03T09:40:00Z',
        },
        createdAt: '2026-10-19T08:15:00Z',
        updatedAt: '2026-12-08T13:15:00Z',
      },
      assessment: {
        conditionChecks: [
          {
            conditionId: 'e0000000-0000-4000-8000-000000030001',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000030002',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000030003',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000030004',
            met: false,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000030005',
            met: true,
          },
        ],
        eligible: false,
        recommendation: 'REJECT',
        comment:
          "Aucune réponse n'est arrivée avant la date limite. Sans audit ni devis, ni l'économie attendue ni le coût des travaux ne peuvent être vérifiés.",
        assessedAt: '2026-11-24T10:20:00Z',
      },
      decision: {
        outcome: 'REJECTED',
        rejectionGround: 'INCOMPLETE',
        motivation:
          "L'appel demande un audit énergétique ou un devis. Ce document manquait à la demande et n'a pas été transmis avant le 17 novembre 2026, malgré notre question du 3 novembre. L'économie attendue ne peut donc pas être vérifiée. L'appel reste ouvert jusqu'au 31 décembre 2028 : une nouvelle demande complète peut encore être introduite.",
        decidedAt: '2026-12-08T13:15:00Z',
      },
      history: [
        {
          step: 'CREATED',
          occurredAt: '2026-10-19T08:15:00Z',
        },
        {
          step: 'SUBMITTED',
          occurredAt: '2026-10-27T13:20:00Z',
        },
        {
          step: 'RECEIPT_EMAILED',
          occurredAt: '2026-10-27T13:20:04Z',
        },
        {
          step: 'INFORMATION_REQUESTED',
          occurredAt: '2026-11-03T09:40:00Z',
        },
        {
          step: 'INFORMATION_REQUEST_EMAILED',
          occurredAt: '2026-11-03T09:40:04Z',
        },
        {
          step: 'ASSESSED',
          occurredAt: '2026-11-24T10:20:00Z',
        },
        {
          step: 'REJECTED',
          occurredAt: '2026-12-08T13:15:00Z',
        },
        {
          step: 'DECISION_EMAILED',
          occurredAt: '2026-12-08T13:15:04Z',
        },
      ],
    },
    {
      application: {
        id: 'a0000000-0000-4000-8000-000000000012',
        reference: 'CG-2026-000012',
        fundingCallId: 'c0000000-0000-4000-8000-000000000004',
        organisationId: 'b0000000-0000-4000-8000-000000000010',
        ownApplication: false,
        status: 'SUBMITTED',
        proposal: {
          title: 'Aide numérique hebdomadaire pour les aînés en résidence-services',
          description:
            "Pourquoi : Beaucoup d'aînés n'osent plus consulter leurs résultats médicaux ou payer une facture en ligne, par peur de se tromper ou d'être victimes d'une fraude.\n\nCe que nous faisons : Nos animateurs, formés à cet accompagnement, se rendent chaque semaine dans quatre résidences-services. Chaque participant avance gratuitement à son rythme et reçoit un carnet pratique en grands caractères.\n\nRésultat : En dix mois, environ 260 personnes apprennent à faire elles-mêmes leurs démarches et à reconnaître un message frauduleux.",
          requestedAmount: 22400,
          totalProjectBudget: 31000,
          language: 'FR',
        },
        documents: [
          {
            id: 'd0000000-0000-4000-8000-000000001201',
            fileName: 'budget-du-projet.pdf',
            sizeInBytes: 45273,
            uploadedAt: '2026-11-17T08:28:00Z',
          },
          {
            id: 'd0000000-0000-4000-8000-000000001202',
            fileName: 'convention-de-partenariat.pdf',
            sizeInBytes: 45273,
            uploadedAt: '2026-12-09T14:19:00Z',
          },
        ],
        submittedAt: '2026-11-17T08:40:00Z',
        informationRequest: {
          question:
            "Votre demande mentionne quatre résidences-services, mais aucun accord écrit n'y est joint. Pouvez-vous ajouter les conventions de partenariat ? Merci également de préciser qui assure les permanences pendant les congés scolaires.",
          replyBy: '2026-12-14T23:00:00Z',
          requestedAt: '2026-11-30T10:10:00Z',
          reply: {
            answer:
              "Vous trouverez en annexe la convention signée par les quatre résidences. Pendant les congés scolaires, deux animatrices bénévoles assurent les permanences, comme le prévoit l'article 4 de la convention.",
            repliedAt: '2026-12-09T14:25:00Z',
          },
        },
        createdAt: '2026-10-26T13:35:00Z',
        updatedAt: '2026-12-09T14:25:00Z',
      },
      history: [
        {
          step: 'CREATED',
          occurredAt: '2026-10-26T13:35:00Z',
        },
        {
          step: 'SUBMITTED',
          occurredAt: '2026-11-17T08:40:00Z',
        },
        {
          step: 'RECEIPT_EMAILED',
          occurredAt: '2026-11-17T08:40:04Z',
        },
        {
          step: 'INFORMATION_REQUESTED',
          occurredAt: '2026-11-30T10:10:00Z',
        },
        {
          step: 'INFORMATION_REQUEST_EMAILED',
          occurredAt: '2026-11-30T10:10:04Z',
        },
        {
          step: 'INFORMATION_PROVIDED',
          occurredAt: '2026-12-09T14:25:00Z',
        },
      ],
    },
    {
      application: {
        id: 'a0000000-0000-4000-8000-000000000013',
        reference: 'CG-2026-000013',
        fundingCallId: 'c0000000-0000-4000-8000-000000000004',
        organisationId: 'b0000000-0000-4000-8000-000000000002',
        ownApplication: false,
        status: 'REJECTED',
        proposal: {
          title: "Cours d'informatique pour les seniors",
          description:
            "Pourquoi : Les seniors ont souvent des difficultés avec l'informatique.\n\nCe que nous faisons : Nous organisons des cours gratuits dans nos locaux pendant huit mois. Le programme et le nombre de groupes seront fixés plus tard, selon les inscriptions.\n\nRésultat : Les participants seront plus à l'aise avec un ordinateur.",
          requestedAmount: 27000,
          totalProjectBudget: 35000,
          language: 'FR',
        },
        documents: [
          {
            id: 'd0000000-0000-4000-8000-000000001301',
            fileName: 'budget-du-projet.pdf',
            sizeInBytes: 45273,
            uploadedAt: '2026-11-05T14:38:00Z',
          },
        ],
        submittedAt: '2026-11-05T14:50:00Z',
        createdAt: '2026-10-28T09:25:00Z',
        updatedAt: '2026-12-03T10:25:00Z',
      },
      assessment: {
        conditionChecks: [
          {
            conditionId: 'e0000000-0000-4000-8000-000000040001',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000040002',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000040003',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000040004',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000040005',
            met: true,
          },
        ],
        eligible: true,
        recommendation: 'REJECT',
        comment:
          "Les conditions de l'appel sont remplies, mais le projet reste trop vague : ni programme, ni nombre de participants, ni méthode. Le matériel représente 60 % du budget, sans explication. Avis défavorable.",
        assessedAt: '2026-11-19T11:05:00Z',
      },
      decision: {
        outcome: 'REJECTED',
        rejectionGround: 'INSUFFICIENT_QUALITY',
        motivation:
          "La demande remplit les conditions de l'appel, mais elle ne permet pas de juger ce que le projet apportera. Le programme, le nombre de participants et la méthode ne sont pas décrits, et l'achat de matériel, qui représente 60 % du budget, n'est pas justifié. Une demande plus détaillée peut encore être introduite jusqu'au 31 décembre 2027.",
        decidedAt: '2026-12-03T10:25:00Z',
      },
      history: [
        {
          step: 'CREATED',
          occurredAt: '2026-10-28T09:25:00Z',
        },
        {
          step: 'SUBMITTED',
          occurredAt: '2026-11-05T14:50:00Z',
        },
        {
          step: 'RECEIPT_EMAILED',
          occurredAt: '2026-11-05T14:50:04Z',
        },
        {
          step: 'ASSESSED',
          occurredAt: '2026-11-19T11:05:00Z',
        },
        {
          step: 'REJECTED',
          occurredAt: '2026-12-03T10:25:00Z',
        },
        {
          step: 'DECISION_EMAILED',
          occurredAt: '2026-12-03T10:25:04Z',
        },
      ],
    },
    {
      application: {
        id: 'a0000000-0000-4000-8000-000000000014',
        reference: 'CG-2026-000014',
        fundingCallId: 'c0000000-0000-4000-8000-000000000004',
        organisationId: 'b0000000-0000-4000-8000-000000000007',
        ownApplication: true,
        status: 'ASSESSED',
        proposal: {
          title: 'Laptops en computerlessen voor gezinnen zonder computer',
          description:
            'Waarom: In onze naschoolse opvang heeft een op de vier kinderen thuis geen computer. Hun ouders moeten schoolrekeningen en rapporten nochtans online opvolgen.\n\nWat we doen: We lenen dertig gereviseerde laptops gratis uit voor een volledig schooljaar. Elke woensdag geven twee opgeleide lesgevers les aan ouders en kinderen samen. Een lokale school en het OCMW verwijzen gezinnen door.\n\nResultaat: Dertig gezinnen kunnen thuis online werken en regelen hun schoolzaken na een jaar zelfstandig.',
          requestedAmount: 17800,
          totalProjectBudget: 24500,
          language: 'NL',
        },
        documents: [
          {
            id: 'd0000000-0000-4000-8000-000000001401',
            fileName: 'projectbegroting.pdf',
            sizeInBytes: 45273,
            uploadedAt: '2026-11-24T12:53:00Z',
          },
        ],
        submittedAt: '2026-11-24T13:05:00Z',
        createdAt: '2026-11-09T08:55:00Z',
        updatedAt: '2026-12-15T09:45:00Z',
      },
      assessment: {
        conditionChecks: [
          {
            conditionId: 'e0000000-0000-4000-8000-000000040001',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000040002',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000040003',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000040004',
            met: true,
          },
          {
            conditionId: 'e0000000-0000-4000-8000-000000040005',
            met: true,
          },
        ],
        eligible: true,
        recommendation: 'APPROVE',
        proposedAmount: 15000,
        comment:
          'Goed project met een duidelijke doelgroep. Voor beheer en herstellingen ontbreekt een offerte, en die post lijkt te hoog ingeschat. Een subsidie van 15.000 euro volstaat om het project uit te voeren.',
        assessedAt: '2026-12-15T09:45:00Z',
      },
      history: [
        {
          step: 'CREATED',
          occurredAt: '2026-11-09T08:55:00Z',
        },
        {
          step: 'SUBMITTED',
          occurredAt: '2026-11-24T13:05:00Z',
        },
        {
          step: 'RECEIPT_EMAILED',
          occurredAt: '2026-11-24T13:05:04Z',
        },
        {
          step: 'ASSESSED',
          occurredAt: '2026-12-15T09:45:00Z',
        },
      ],
    },
    {
      application: {
        id: 'a0000000-0000-4000-8000-000000000015',
        reference: 'CG-2026-000015',
        fundingCallId: 'c0000000-0000-4000-8000-000000000003',
        organisationId: 'b0000000-0000-4000-8000-000000000005',
        ownApplication: true,
        status: 'INFORMATION_REQUESTED',
        proposal: {
          title: 'Nieuwe ramen met hoogrendementsglas voor het jeugdhuis',
          description:
            'Waarom: De ramen van het jeugdhuis dateren van 1978 en hebben enkel glas. In de winter blijft de grote zaal onder de 17 graden, waardoor we activiteiten moeten schrappen. We huren het gebouw van een privé-eigenaar, met een overeenkomst tot 2029.\n\nWat we doen: We vervangen 64 m² glas en schrijnwerk door houten ramen met hoogrendementsglas.\n\nResultaat: We verwachten 22 % minder gasverbruik en kunnen de zaal ook in januari en februari gebruiken, voor 140 jongeren per week.',
          requestedAmount: 32500,
          totalProjectBudget: 46000,
          language: 'NL',
        },
        documents: [
          {
            id: 'd0000000-0000-4000-8000-000000001501',
            fileName: 'projectbegroting.pdf',
            sizeInBytes: 45273,
            uploadedAt: '2026-12-08T10:43:00Z',
          },
        ],
        submittedAt: '2026-12-08T10:55:00Z',
        informationRequest: {
          question:
            'De huurovereenkomst die u beschrijft, loopt af in 2029, terwijl de oproep vraagt dat u het gebouw nog minstens vijf jaar mag gebruiken. Kunt u een verlenging of een verklaring van de eigenaar toevoegen? Voeg ook de offerte van de schrijnwerker toe.',
          replyBy: '2027-01-11T23:00:00Z',
          requestedAt: '2026-12-21T09:30:00Z',
        },
        createdAt: '2026-11-16T14:00:00Z',
        updatedAt: '2026-12-21T09:30:00Z',
      },
      history: [
        {
          step: 'CREATED',
          occurredAt: '2026-11-16T14:00:00Z',
        },
        {
          step: 'SUBMITTED',
          occurredAt: '2026-12-08T10:55:00Z',
        },
        {
          step: 'RECEIPT_EMAILED',
          occurredAt: '2026-12-08T10:55:04Z',
        },
        {
          step: 'INFORMATION_REQUESTED',
          occurredAt: '2026-12-21T09:30:00Z',
        },
        {
          step: 'INFORMATION_REQUEST_EMAILED',
          occurredAt: '2026-12-21T09:30:04Z',
        },
      ],
    },
    {
      application: {
        id: 'a0000000-0000-4000-8000-000000000016',
        reference: 'CG-2026-000016',
        fundingCallId: 'c0000000-0000-4000-8000-000000000004',
        organisationId: 'b0000000-0000-4000-8000-000000000011',
        ownApplication: false,
        status: 'SUBMITTED',
        proposal: {
          title: 'Digitale hulp voor nieuwkomers in hun eigen taal',
          description:
            'Waarom: Wie pas in België aankomt, moet zich snel inschrijven bij een school, een ziekenfonds en de VDAB, en dat bijna altijd online en in een nieuwe taal.\n\nWat we doen: We leiden twintig nieuwkomers die al langer in het land zijn op tot digicoach. Zij helpen anderen gratis in hun eigen taal, elke week op vaste momenten in drie onthaalcentra.\n\nResultaat: In twaalf maanden helpen we 400 mensen met hun eerste online aanvragen in België.',
          requestedAmount: 28750,
          totalProjectBudget: 39000,
          language: 'NL',
        },
        documents: [
          {
            id: 'd0000000-0000-4000-8000-000000001601',
            fileName: 'projectbegroting.pdf',
            sizeInBytes: 45273,
            uploadedAt: '2026-12-03T08:58:00Z',
          },
        ],
        submittedAt: '2026-12-03T09:10:00Z',
        createdAt: '2026-11-23T10:15:00Z',
        updatedAt: '2026-12-03T09:10:00Z',
      },
      history: [
        {
          step: 'CREATED',
          occurredAt: '2026-11-23T10:15:00Z',
        },
        {
          step: 'SUBMITTED',
          occurredAt: '2026-12-03T09:10:00Z',
        },
        {
          step: 'RECEIPT_EMAILED',
          occurredAt: '2026-12-03T09:10:04Z',
        },
      ],
    },
    {
      application: {
        id: 'a0000000-0000-4000-8000-000000000017',
        reference: 'CG-2026-000017',
        fundingCallId: 'c0000000-0000-4000-8000-000000000003',
        organisationId: 'b0000000-0000-4000-8000-000000000001',
        ownApplication: false,
        status: 'INFORMATION_REQUESTED',
        proposal: {
          title: 'Ledverlichting en ventilatie voor het documentatiecentrum',
          description:
            'Waarom: Ons documentatiecentrum heeft nog 86 tl-lampen en geen mechanische ventilatie. De vochtigheid schommelt sterk, wat slecht is voor de collectie en voor onze bezoekers. We zijn eigenaar van het gebouw.\n\nWat we doen: We plaatsen ledverlichting met aanwezigheidsdetectie en een ventilatiesysteem dat warmte terugwint.\n\nResultaat: Volgens de offerte voor de verlichting besparen we daarmee al 4.300 kWh per jaar. De ventilatie houdt de vochtigheid het hele jaar stabiel.',
          requestedAmount: 14200,
          totalProjectBudget: 19800,
          language: 'NL',
        },
        documents: [
          {
            id: 'd0000000-0000-4000-8000-000000001701',
            fileName: 'projectbegroting.pdf',
            sizeInBytes: 45273,
            uploadedAt: '2026-12-15T13:08:00Z',
          },
        ],
        submittedAt: '2026-12-15T13:20:00Z',
        informationRequest: {
          question:
            'U vermeldt een offerte voor de verlichting, maar niet voor de ventilatie, die meer dan de helft van de kosten uitmaakt. Kunt u een offerte voor het ventilatiesysteem toevoegen, met de verwachte energiebesparing?',
          replyBy: '2027-01-05T23:00:00Z',
          requestedAt: '2026-12-22T10:05:00Z',
        },
        createdAt: '2026-12-07T09:40:00Z',
        updatedAt: '2026-12-22T10:05:00Z',
      },
      history: [
        {
          step: 'CREATED',
          occurredAt: '2026-12-07T09:40:00Z',
        },
        {
          step: 'SUBMITTED',
          occurredAt: '2026-12-15T13:20:00Z',
        },
        {
          step: 'RECEIPT_EMAILED',
          occurredAt: '2026-12-15T13:20:04Z',
        },
        {
          step: 'INFORMATION_REQUESTED',
          occurredAt: '2026-12-22T10:05:00Z',
        },
        {
          step: 'INFORMATION_REQUEST_EMAILED',
          occurredAt: '2026-12-22T10:05:04Z',
        },
      ],
    },
    {
      application: {
        id: 'a0000000-0000-4000-8000-000000000018',
        reference: 'CG-2026-000018',
        fundingCallId: 'c0000000-0000-4000-8000-000000000004',
        organisationId: 'b0000000-0000-4000-8000-000000000004',
        ownApplication: false,
        status: 'SUBMITTED',
        proposal: {
          title: 'Ateliers sur la sécurité en ligne pour les parents',
          description:
            'Pourquoi : Beaucoup de parents se sentent dépassés par les applications que leurs enfants utilisent et ne savent pas comment réagir en cas de problème.\n\nCe que nous faisons : Deux formateurs animent deux séries de huit ateliers gratuits sur les mots de passe, le contrôle parental, le harcèlement en ligne et les arnaques. Une garderie est prévue pendant les ateliers.\n\nRésultat : Soixante parents apprennent à protéger leur famille en ligne. Ceux qui le souhaitent sont ensuite suivis individuellement pendant six mois.',
          requestedAmount: 11600,
          totalProjectBudget: 15200,
          language: 'FR',
        },
        documents: [
          {
            id: 'd0000000-0000-4000-8000-000000001801',
            fileName: 'budget-du-projet.pdf',
            sizeInBytes: 45273,
            uploadedAt: '2026-12-22T10:23:00Z',
          },
        ],
        submittedAt: '2026-12-22T10:35:00Z',
        createdAt: '2026-12-14T15:05:00Z',
        updatedAt: '2026-12-22T10:35:00Z',
      },
      history: [
        {
          step: 'CREATED',
          occurredAt: '2026-12-14T15:05:00Z',
        },
        {
          step: 'SUBMITTED',
          occurredAt: '2026-12-22T10:35:00Z',
        },
        {
          step: 'RECEIPT_EMAILED',
          occurredAt: '2026-12-22T10:35:04Z',
        },
      ],
    },
    {
      application: {
        id: 'a0000000-0000-4000-8000-000000000019',
        reference: 'CG-2026-000019',
        fundingCallId: 'c0000000-0000-4000-8000-000000000004',
        organisationId: 'b0000000-0000-4000-8000-000000000005',
        ownApplication: true,
        status: 'DRAFT',
        proposal: {
          title: 'Jongeren helpen buurtbewoners met hun smartphone',
          description:
            'Waarom: Oudere buurtbewoners komen geregeld het jeugdhuis binnen met vragen over hun smartphone: een afspraak maken bij de dokter, een foto doorsturen of itsme installeren. Rustige hulp dicht bij huis vinden ze nergens.\n\nWat we doen: Twaalf jongeren van 16 tot 22 jaar volgen vier vormingsavonden, ook over privacy. Daarna helpen ze negen maanden lang elke woensdagnamiddag in het jeugdhuis. Deelnemen is gratis, en wie geen toestel heeft, oefent op een van onze zes smartphones.\n\nResultaat: We verwachten 25 bezoekers per week. Jongeren en ouderen uit de buurt leren elkaar kennen.',
          requestedAmount: 12400,
          totalProjectBudget: 16800,
          language: 'NL',
        },
        documents: [
          {
            id: 'd0000000-0000-4000-8000-000000001901',
            fileName: 'projectbegroting.pdf',
            sizeInBytes: 45273,
            uploadedAt: '2026-12-21T15:42:00Z',
          },
        ],
        createdAt: '2026-12-21T15:10:00Z',
        updatedAt: '2026-12-21T15:42:00Z',
      },
      history: [
        {
          step: 'CREATED',
          occurredAt: '2026-12-21T15:10:00Z',
        },
      ],
    },
  ],
};
