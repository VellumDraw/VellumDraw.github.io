// KhianKrub Style A 24x24 multi-tone SVG icon renderer + interactive 0.4.0 UI controls.
(function () {
  var PALETTES = {
    light: {
      ink: "#2B3445",
      surface: "#FFFFFF",
      tint: "0.16",
      tint_s: "0.26",
      blue: "#2563EB",
      teal: "#0D9488",
      green: "#16A34A",
      orange: "#EA580C",
      red: "#DC2626",
      purple: "#7C3AED",
      gold: "#D97706",
      pink: "#DB2777"
    },
    dark: {
      ink: "#E2E8F0",
      surface: "#1D232C",
      tint: "0.24",
      tint_s: "0.34",
      blue: "#60A5FA",
      teal: "#2DD4BF",
      green: "#4ADE80",
      orange: "#FB923C",
      red: "#F87171",
      purple: "#A78BFA",
      gold: "#FBBF24",
      pink: "#F472B6"
    },
    onCobalt: {
      ink: "#F1F5F9",
      surface: "#1E3A8A",
      tint: "0.26",
      tint_s: "0.36",
      blue: "#93C5FD",
      teal: "#5EEAD4",
      green: "#86EFAC",
      orange: "#FDBA74",
      red: "#FCA5A5",
      purple: "#C4B5FD",
      gold: "#FCD34D",
      pink: "#F9A8D4"
    },
    onTeal: {
      ink: "#FFFFFF",
      surface: "#0F766E",
      tint: "0.28",
      tint_s: "0.38",
      blue: "#BAE6FD",
      teal: "#5EEAD4",
      green: "#86EFAC",
      orange: "#FDE68A",
      red: "#FCA5A5",
      purple: "#DDD6FE",
      gold: "#FDE68A",
      pink: "#FBCFE8"
    }
  };

  var ICONS = {
    Save: '<path d="M5 4h11l3 3v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z"/><path d="M8 4v5h7V4" stroke="{blue}" fill="{blue}" fill-opacity="{tint}"/><rect x="7.5" y="13" width="9" height="7" rx="1" stroke="{blue}" fill="{blue}" fill-opacity="{tint}"/><line x1="10" y1="16.5" x2="14" y2="16.5" stroke="{blue}"/>',
    CopyEmf: '<rect x="3.5" y="3.5" width="13" height="16" rx="2"/><path d="M6.5 13c1.3-4.2 5.2-4.2 6.5-0.8" stroke="{blue}"/><circle cx="6.5" cy="13" r="1.35" stroke="{blue}" fill="{blue}" fill-opacity="{tint_s}"/><circle cx="13" cy="12.2" r="1.35" stroke="{blue}" fill="{blue}" fill-opacity="{tint_s}"/><line x1="6.5" y1="7.5" x2="12.5" y2="7.5" stroke="{blue}" stroke-opacity="0.7"/><rect x="11.5" y="13.5" width="9.5" height="7.5" rx="2" fill="{surface}" stroke="none"/><rect x="11.5" y="13.5" width="9.5" height="7.5" rx="2" stroke="{teal}" fill="{teal}" fill-opacity="{tint_s}"/><path d="M14.2 17.3l1.6 1.5 2.7-3" stroke="{teal}" stroke-width="1.9"/>',
    CopyPng: '<path d="M17.5 9h1.5a1.5 1.5 0 0 1 1.5 1.5v7A1.5 1.5 0 0 1 19 19H9a1.5 1.5 0 0 1-1.5-1.5V17"/><rect x="3.5" y="4.5" width="14" height="12.5" rx="2" fill="{surface}" stroke="none"/><path d="M4.5 16.2v-0.5l3.8-3.8 2.4 2.4 2.1-2.1 3.7 3.5v0.5H4.5z" stroke="none" fill="{green}" fill-opacity="{tint}"/><path d="M4.5 15.7l3.8-3.8 2.4 2.4 2.1-2.1 3.7 3.5" stroke="{green}"/><circle cx="14" cy="8.2" r="1.25" stroke="{gold}" fill="{gold}" fill-opacity="{tint_s}"/><rect x="3.5" y="4.5" width="14" height="12.5" rx="2"/>',
    OfficeEditable: '<path d="M3.5 6a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v2.5h-17V6z" stroke="none" fill="{orange}" fill-opacity="{tint_s}"/><rect x="3.5" y="4" width="17" height="16" rx="2"/><line x1="3.5" y1="8.5" x2="20.5" y2="8.5" stroke="{orange}"/><rect x="7.5" y="11.5" width="9" height="5.5" rx="0.8" stroke="{blue}" fill="{blue}" fill-opacity="{tint}"/><circle cx="7.5" cy="11.5" r="1" fill="{blue}" stroke="none"/><circle cx="16.5" cy="11.5" r="1" fill="{blue}" stroke="none"/><circle cx="7.5" cy="17" r="1" fill="{blue}" stroke="none"/><circle cx="16.5" cy="17" r="1" fill="{blue}" stroke="none"/>',
    Export: '<rect x="4" y="8" width="12" height="12" rx="1.5" stroke="none" fill="{teal}" fill-opacity="{tint}"/><path d="M12 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6"/><path d="M14.5 4H20v5.5" stroke="{teal}" stroke-width="2"/><path d="M11 13l9-9" stroke="{teal}" stroke-width="2"/>',
    Help: '<circle cx="12" cy="12" r="9" fill="{blue}" fill-opacity="{tint}"/><path d="M9.4 9.2a2.7 2.7 0 0 1 5.1 1c0 1.6-2.5 2-2.5 3.3" stroke="{blue}" stroke-width="1.9"/><circle cx="12" cy="16.8" r="1" fill="{blue}" stroke="none"/>',
    DonateSubtle: '<path d="M12 19.5l-6.4-6.1a4.2 4.2 0 0 1 5.9-6L12 8l.5-.6a4.2 4.2 0 0 1 5.9 6L12 19.5z" stroke="{pink}" fill="{pink}" fill-opacity="{tint}"/>',
    Paste: '<path d="M9 5H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h4.5"/><path d="M15 5h1a2 2 0 0 1 2 2v2.5"/><rect x="9" y="3" width="6" height="3.5" rx="1" stroke="{gold}" fill="{gold}" fill-opacity="{tint_s}"/><rect x="10.5" y="10" width="9.5" height="11" rx="1.5" fill="{surface}" stroke="none"/><rect x="10.5" y="10" width="9.5" height="11" rx="1.5" stroke="{blue}" fill="{blue}" fill-opacity="{tint}"/><line x1="13.2" y1="14" x2="17.2" y2="14" stroke="{blue}"/><line x1="13.2" y1="17" x2="16.2" y2="17" stroke="{blue}"/>',
    Cut: '<line x1="9" y1="8.7" x2="19.5" y2="17.5"/><line x1="9" y1="15.3" x2="19.5" y2="6.5"/><circle cx="7" cy="7" r="2.6" stroke="{red}" fill="{red}" fill-opacity="{tint}"/><circle cx="7" cy="17" r="2.6" stroke="{red}" fill="{red}" fill-opacity="{tint}"/>',
    Copy: '<path d="M15 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"/><rect x="9" y="8" width="11" height="12" rx="2" fill="{surface}" stroke="none"/><rect x="9" y="8" width="11" height="12" rx="2" stroke="{blue}" fill="{blue}" fill-opacity="{tint}"/><line x1="12" y1="12.5" x2="17" y2="12.5" stroke="{blue}"/><line x1="12" y1="15.8" x2="15.5" y2="15.8" stroke="{blue}"/>',
    FormatPainter: '<path d="M14.5 3.5l6 6-5.2 5.2-6-6 5.2-5.2z" stroke="{gold}" fill="{gold}" fill-opacity="{tint}"/><path d="M9.3 8.7l6 6-2 2a2.6 2.6 0 0 1-3.7 0l-2.3-2.3a2.6 2.6 0 0 1 0-3.7l2-2z"/><line x1="10.8" y1="10.2" x2="13.8" y2="13.2" stroke="{orange}"/><path d="M6.8 15.6L4 20l4.4-2.8" stroke="{gold}" fill="{gold}" fill-opacity="{tint_s}"/>',
    Pointer: '<path d="M5.5 4l13 7.2-5.8 1.6-2.2 5.7L5.5 4z" fill="{blue}" fill-opacity="{tint_s}"/><line x1="12.7" y1="12.8" x2="18" y2="18.1" stroke="{blue}" stroke-width="2"/>',
    Connector: '<path d="M7.5 6.5H12v11h6.5"/><circle cx="5.5" cy="6.5" r="2.2" stroke="{teal}" fill="{teal}" fill-opacity="{tint_s}"/><path d="M16 14.5l3 3-3 3" stroke="{teal}" stroke-width="2"/>',
    TextBox: '<rect x="5" y="5" width="14" height="14" rx="1"/><path d="M9.2 9.2h5.6"/><path d="M12 9.2v6"/><circle cx="5" cy="5" r="1.6" stroke="{blue}" fill="{surface}"/><circle cx="19" cy="5" r="1.6" stroke="{blue}" fill="{surface}"/><circle cx="5" cy="19" r="1.6" stroke="{blue}" fill="{surface}"/><circle cx="19" cy="19" r="1.6" stroke="{blue}" fill="{surface}"/>',
    Equation: '<rect x="3.5" y="3.5" width="17" height="17" rx="3.2" fill="{purple}" fill-opacity="{tint}"/><path d="M15.8 7.8H8.5l4.2 4.2-4.2 4.2h7.3" stroke="{purple}" stroke-width="2"/>',
    Rect: '<rect x="4" y="6" width="16" height="12" rx="1.8" fill="{blue}" fill-opacity="{tint}"/><circle cx="4" cy="6" r="1.35" stroke="{blue}" fill="{surface}"/><circle cx="20" cy="18" r="1.35" stroke="{blue}" fill="{surface}"/>',
    Ellipse: '<ellipse cx="12" cy="12" rx="8.5" ry="6" fill="{teal}" fill-opacity="{tint}"/><circle cx="3.5" cy="12" r="1.3" stroke="{teal}" fill="{surface}"/><circle cx="20.5" cy="12" r="1.3" stroke="{teal}" fill="{surface}"/>',
    Polyline: '<path d="M4.5 17.5L9.5 7.5L15 15.5L19.5 6.5"/><circle cx="4.5" cy="17.5" r="1.6" stroke="{teal}" fill="{surface}"/><circle cx="9.5" cy="7.5" r="1.6" stroke="{teal}" fill="{teal}" fill-opacity="{tint_s}"/><circle cx="15" cy="15.5" r="1.6" stroke="{teal}" fill="{teal}" fill-opacity="{tint_s}"/><circle cx="19.5" cy="6.5" r="1.6" stroke="{teal}" fill="{surface}"/>',
    Diamond: '<path d="M12 3.5L20.5 12L12 20.5L3.5 12Z" fill="{orange}" fill-opacity="{tint}"/><circle cx="12" cy="3.5" r="1.35" stroke="{orange}" fill="{surface}"/><circle cx="12" cy="20.5" r="1.35" stroke="{orange}" fill="{surface}"/>',
    Dimension: '<line x1="4" y1="6" x2="4" y2="18"/><line x1="20" y1="6" x2="20" y2="18"/><line x1="5.2" y1="12" x2="18.8" y2="12" stroke="{gold}" stroke-width="1.9"/><path d="M8 9.5L5.2 12l2.8 2.5" stroke="{gold}"/><path d="M16 9.5l2.8 2.5-2.8 2.5" stroke="{gold}"/>',
    FillColor: '<path d="M11 4l6.3 6.3-5.3 5.3a1.5 1.5 0 0 1-2.1 0L5.5 11.2a1.5 1.5 0 0 1 0-2.1L11 4z" fill="{pink}" fill-opacity="{tint}"/><line x1="8.8" y1="3.5" x2="11.5" y2="6.2"/><path d="M18.6 11.5c1 1.3 1.5 2.1 1.5 2.9a1.5 1.5 0 0 1-3 0c0-.8.5-1.6 1.5-2.9z" stroke="{pink}" fill="{pink}" fill-opacity="{tint_s}"/><rect x="4" y="18.4" width="16" height="2.8" rx="1.2" stroke="none" fill="{pink}"/>',
    Effects: '<path d="M8 18.5v1a1.5 1.5 0 0 0 1.5 1.5h8.5a1.5 1.5 0 0 0 1.5-1.5V11a1.5 1.5 0 0 0-1.5-1.5h-1.5" stroke="{orange}" fill="{orange}" fill-opacity="{tint}"/><rect x="4" y="6.5" width="12" height="12" rx="2" fill="{surface}"/><path d="M18.5 3v4M16.5 5h4" stroke="{gold}" stroke-width="1.9"/>',
    Picture: '<path d="M4.5 18.5v-1.8l4.8-4.8 3.2 3.2 2.5-2.5 4.5 4.1v1.8H4.5z" stroke="none" fill="{green}" fill-opacity="{tint}"/><path d="M4.5 16.7l4.8-4.8 3.2 3.2 2.5-2.5 4.5 4.1" stroke="{green}"/><circle cx="15.5" cy="8.8" r="1.5" stroke="{gold}" fill="{gold}" fill-opacity="{tint_s}"/><rect x="3.5" y="4.5" width="17" height="15" rx="2.2"/>',
    Crop: '<rect x="7" y="7" width="10" height="10" stroke="none" fill="{red}" fill-opacity="{tint}"/><path d="M7 3.5V16a1 1 0 0 0 1 1h12.5"/><path d="M3.5 7H16a1 1 0 0 1 1 1v12.5"/><path d="M17 7l3-3" stroke="{red}" stroke-width="1.9"/><path d="M7 17l-3 3" stroke="{red}" stroke-width="1.9"/>',
    EmfToShapes: '<rect x="4" y="4" width="7" height="7" rx="1.2" stroke="{blue}" fill="{blue}" fill-opacity="{tint}"/><circle cx="16.8" cy="7.5" r="3.4" stroke="{orange}" fill="{orange}" fill-opacity="{tint}"/><path d="M7.5 13.5l4 6.5H3.5l4-6.5z" stroke="{teal}" fill="{teal}" fill-opacity="{tint}"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.2"/>',
    TableGrid: '<path d="M3.5 6.5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v3h-17v-3z" stroke="none" fill="{blue}" fill-opacity="{tint_s}"/><line x1="3.5" y1="9.5" x2="20.5" y2="9.5" stroke="{blue}"/><line x1="3.5" y1="14.5" x2="20.5" y2="14.5"/><line x1="9.2" y1="4.5" x2="9.2" y2="19.5"/><line x1="14.8" y1="4.5" x2="14.8" y2="19.5"/><rect x="3.5" y="4.5" width="17" height="15" rx="2"/>',
    Callout: '<path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-3.5 3.5V16H6a2 2 0 0 1-2-2V6z" stroke="none" fill="{orange}" fill-opacity="{tint}"/><path d="M13 16H11l-3.5 3.5V16H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5.5"/><line x1="8" y1="8.8" x2="15.5" y2="8.8" stroke="{orange}"/><line x1="8" y1="12.2" x2="12.2" y2="12.2" stroke="{orange}"/><path d="M17.5 14v6M14.5 17h6" stroke="{green}" stroke-width="2"/>',
    EquationBig: '<path d="M11.8 5.2c-1.5 0-2.4 1-2.7 2.8L7.2 17c-.3 1.5-1.1 2.2-2.2 2.2"/><line x1="5.8" y1="10.8" x2="11.2" y2="10.8"/><circle cx="16.2" cy="15.2" r="4.2" stroke="none" fill="{purple}" fill-opacity="{tint}"/><path d="M13.8 12.6l4.8 5.2M18.6 12.6l-4.8 5.2" stroke="{purple}" stroke-width="2"/>',
    NewPage: '<path d="M6 4h8l4 4v11a1.5 1.5 0 0 1-1.5 1.5h-10.5A1.5 1.5 0 0 1 4.5 19V5.5A1.5 1.5 0 0 1 6 4z" fill="{blue}" fill-opacity="{tint}"/><path d="M14 4v4h4"/><path d="M12 11.2v5.6M9.2 14h5.6" stroke="{green}" stroke-width="2"/>',
    PageSize: '<rect x="7.5" y="7" width="12" height="13.5" rx="1.8" fill="{blue}" fill-opacity="{tint}"/><path d="M4 8.5v10.5M2.7 9.8L4 8.2l1.3 1.6M2.7 17.8L4 19.4l1.3-1.6" stroke="{gold}"/><path d="M9 3.8h9M10.3 2.5L8.7 3.8l1.6 1.3M16.7 2.5l1.6 1.3-1.6 1.3" stroke="{gold}"/>',
    Orientation: '<rect x="4" y="4" width="10.2" height="13.5" rx="1.6" fill="{blue}" fill-opacity="{tint}"/><path d="M17.8 9.5A6.5 6.5 0 0 1 12.5 20" stroke="{teal}" stroke-width="1.9"/><path d="M15.8 11.2l2-2 1.8 2.2" stroke="{teal}"/><path d="M14.5 18.2L12.3 20l2.1 1.7" stroke="{teal}"/>',
    FitDrawing: '<rect x="8" y="8" width="8" height="8" rx="1.4" stroke="{blue}" fill="{blue}" fill-opacity="{tint_s}"/><path d="M4 8.5V4h4.5M20 8.5V4h-4.5M4 15.5V20h4.5M20 15.5V20h-4.5" stroke="{green}" stroke-width="1.9"/>',
    AutoSize: '<rect x="4" y="4" width="10.5" height="10.5" rx="1.5"/><path d="M14.5 9.2H20M17.8 6.8l2.5 2.4-2.5 2.5" stroke="{green}" stroke-width="1.9"/><path d="M9.2 14.5V20M6.8 17.8l2.4 2.5 2.5-2.5" stroke="{green}" stroke-width="1.9"/><rect x="15" y="15" width="4.5" height="4.5" rx="1" stroke="{green}" stroke-dasharray="2 1.5" fill="{green}" fill-opacity="{tint}"/>',
    ColorTheme: '<rect x="3.5" y="3.5" width="17" height="17" rx="2.8"/><circle cx="9" cy="9" r="2.2" stroke="{blue}" fill="{blue}" fill-opacity="{tint_s}"/><circle cx="15" cy="9" r="2.2" stroke="{teal}" fill="{teal}" fill-opacity="{tint_s}"/><circle cx="9" cy="15" r="2.2" stroke="{orange}" fill="{orange}" fill-opacity="{tint_s}"/><circle cx="15" cy="15" r="2.2" stroke="{pink}" fill="{pink}" fill-opacity="{tint_s}"/>',
    DocFonts: '<path d="M4.5 18L9 6l4.5 12"/><line x1="6" y1="14.2" x2="12" y2="14.2"/><circle cx="17.3" cy="15.8" r="2.2" stroke="{purple}" fill="{purple}" fill-opacity="{tint}"/><path d="M19.5 18v-5.3a2.2 2.2 0 0 0-4-1.3" stroke="{purple}"/>',
    ScaleRuler: '<path d="M16.5 3.5l4 4L7.5 20.5l-4-4L16.5 3.5z" fill="{gold}" fill-opacity="{tint}"/><line x1="14" y1="6" x2="15.8" y2="7.8" stroke="{gold}"/><line x1="11" y1="9" x2="13.2" y2="11.2" stroke="{gold}"/><line x1="8" y1="12" x2="9.8" y2="13.8" stroke="{gold}"/>',
    AlignLeft: '<line x1="4.5" y1="4" x2="4.5" y2="20" stroke="{orange}" stroke-width="2"/><rect x="7.5" y="6.5" width="12" height="4" rx="1" fill="{blue}" fill-opacity="{tint}"/><rect x="7.5" y="13.5" width="7.5" height="4" rx="1" fill="{blue}" fill-opacity="{tint}"/>',
    DistributeH: '<line x1="4.5" y1="4" x2="4.5" y2="20" stroke="{orange}" stroke-width="1.9"/><line x1="19.5" y1="4" x2="19.5" y2="20" stroke="{orange}" stroke-width="1.9"/><rect x="9.5" y="6.5" width="5" height="11" rx="1" stroke="{teal}" fill="{teal}" fill-opacity="{tint_s}"/>',
    BringFront: '<rect x="10" y="10" width="10" height="10" rx="1.5" stroke-dasharray="2.5 2"/><rect x="4" y="4" width="10.5" height="10.5" rx="1.6" fill="{surface}" stroke="none"/><rect x="4" y="4" width="10.5" height="10.5" rx="1.6" stroke="{blue}" fill="{blue}" fill-opacity="{tint_s}"/>',
    RotateCw: '<path d="M19.2 12a7.2 7.2 0 1 1-2.1-5.1L19.2 9" stroke="{teal}"/><path d="M19.5 4.5V9H15" stroke="{teal}" stroke-width="2"/><rect x="9.8" y="9.8" width="4.4" height="4.4" rx="1" fill="{teal}" fill-opacity="{tint}"/>',
    FlipH: '<line x1="12" y1="3.5" x2="12" y2="20.5" stroke="{orange}" stroke-dasharray="2.5 2.2"/><path d="M9 6.5L4 17.5h5V6.5z"/><path d="M15 6.5l5 11h-5V6.5z" stroke="{blue}" fill="{blue}" fill-opacity="{tint_s}"/>',
    Group: '<path d="M4 7.5V4h3.5M20 7.5V4h-3.5M4 16.5V20h3.5M20 16.5V20h-3.5"/><rect x="6.8" y="6.8" width="6.5" height="6.5" rx="1.2" stroke="{blue}" fill="{blue}" fill-opacity="{tint}"/><rect x="10.7" y="10.7" width="6.5" height="6.5" rx="1.2" fill="{surface}" stroke="none"/><rect x="10.7" y="10.7" width="6.5" height="6.5" rx="1.2" stroke="{teal}" fill="{teal}" fill-opacity="{tint_s}"/>',
    MergeUnion: '<path d="M4.5 6a1.5 1.5 0 0 1 1.5-1.5h7A1.5 1.5 0 0 1 14.5 6v3.5H18A1.5 1.5 0 0 1 19.5 11v7a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 9.5 18v-3.5H6A1.5 1.5 0 0 1 4.5 13V6z" stroke="{purple}" fill="{purple}" fill-opacity="{tint}"/>',
    AutoLayout: '<path d="M12 8.5V12M7 15.5V12h10v3.5"/><rect x="9" y="4" width="6" height="4.5" rx="1.1" stroke="{blue}" fill="{blue}" fill-opacity="{tint_s}"/><rect x="4" y="15.5" width="6" height="4.5" rx="1.1" stroke="{teal}" fill="{teal}" fill-opacity="{tint_s}"/><rect x="14" y="15.5" width="6" height="4.5" rx="1.1" stroke="{teal}" fill="{teal}" fill-opacity="{tint_s}"/>',
    Ruler: '<path d="M4 4h16v4.5H8.5V20H4V4z" fill="{gold}" fill-opacity="{tint}"/><line x1="12" y1="4.2" x2="12" y2="6.5" stroke="{gold}"/><line x1="16" y1="4.2" x2="16" y2="6.5" stroke="{gold}"/><line x1="4.2" y1="12" x2="6.5" y2="12" stroke="{gold}"/><line x1="4.2" y1="16" x2="6.5" y2="16" stroke="{gold}"/>',
    Grid: '<rect x="9.3" y="9.3" width="5.4" height="5.4" stroke="none" fill="{blue}" fill-opacity="{tint_s}"/><line x1="9.3" y1="4" x2="9.3" y2="20" stroke="{blue}"/><line x1="14.7" y1="4" x2="14.7" y2="20" stroke="{blue}"/><line x1="4" y1="9.3" x2="20" y2="9.3" stroke="{blue}"/><line x1="4" y1="14.7" x2="20" y2="14.7" stroke="{blue}"/><rect x="4" y="4" width="16" height="16" rx="1.8"/>',
    Guides: '<rect x="4" y="4" width="16" height="16" rx="2"/><line x1="9.5" y1="4.5" x2="9.5" y2="19.5" stroke="{orange}" stroke-dasharray="2.6 2.2"/><line x1="4.5" y1="14.5" x2="19.5" y2="14.5" stroke="{orange}" stroke-dasharray="2.6 2.2"/><circle cx="9.5" cy="14.5" r="1.4" fill="{orange}" stroke="none"/>',
    Snap: '<path d="M5.5 6v6.5a6.5 6.5 0 0 0 13 0V6h-3.5v6.5a3 3 0 0 1-6 0V6H5.5z" fill="{red}" fill-opacity="{tint}"/><rect x="5.5" y="6" width="3.5" height="3.2" stroke="{red}" fill="{red}" fill-opacity="{tint_s}"/><rect x="15" y="6" width="3.5" height="3.2" stroke="{red}" fill="{red}" fill-opacity="{tint_s}"/><line x1="7.2" y1="3" x2="7.2" y2="3.8" stroke="{blue}" stroke-width="2"/><line x1="16.8" y1="3" x2="16.8" y2="3.8" stroke="{blue}" stroke-width="2"/>',
    Glue: '<rect x="3.5" y="7" width="8" height="10" rx="1.5" fill="{teal}" fill-opacity="{tint}"/><line x1="14.2" y1="12" x2="20.5" y2="12" stroke="{teal}" stroke-width="1.9"/><circle cx="11.8" cy="12" r="2.6" stroke="{orange}" fill="{orange}" fill-opacity="{tint_s}"/><circle cx="11.8" cy="12" r="0.9" fill="{orange}" stroke="none"/>',
    ZoomFit: '<circle cx="10.8" cy="10.8" r="6.8" fill="{blue}" fill-opacity="{tint}"/><path d="M8.2 9.8V8.2h1.6M13.4 9.8V8.2h-1.6M8.2 11.8v1.6h1.6M13.4 11.8v1.6h-1.6" stroke="{teal}" stroke-width="1.85"/><line x1="15.8" y1="15.8" x2="20" y2="20" stroke-width="2"/>',
    Zoom100: '<rect x="3.5" y="5" width="17" height="14" rx="2.5" fill="{blue}" fill-opacity="{tint}"/><path d="M8.4 9.2v5.6M7.3 10.2l1.1-1" stroke="{blue}" stroke-width="1.9"/><path d="M15.8 9.2v5.6M14.7 10.2l1.1-1" stroke="{blue}" stroke-width="1.9"/><circle cx="12" cy="10.6" r="0.85" fill="{blue}" stroke="none"/><circle cx="12" cy="13.6" r="0.85" fill="{blue}" stroke="none"/>',
    LayersPane: '<path d="M4 16.5l8 4 8-4"/><path d="M4 12.5l8 4 8-4" stroke="{blue}"/><path d="M12 4.2L20 8.2L12 12.2L4 8.2Z" stroke="{purple}" fill="{purple}" fill-opacity="{tint_s}"/>',
    AssistantPane: '<path d="M10.5 3.8l1.8 4.8 4.8 1.8-4.8 1.8-1.8 4.8-1.8-4.8-4.8-1.8 4.8-1.8 1.8-4.8z" stroke="{purple}" fill="{purple}" fill-opacity="{tint}"/><path d="M17.8 13.8l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2z" stroke="{gold}" fill="{gold}" fill-opacity="{tint_s}"/><circle cx="17.8" cy="6" r="1" fill="{gold}" stroke="none"/>',
    ThemeToggle: '<circle cx="9.2" cy="9.2" r="3" stroke="{gold}" fill="{gold}" fill-opacity="{tint_s}"/><path d="M9.2 3.8v1.1M3.8 9.2h1.1M5.4 5.4l.8.8M13 5.4l-.8.8M5.4 13l.8-.8" stroke="{gold}"/><path d="M19.8 16.2a4.8 4.8 0 0 1-6.2-6.2 5 5 0 1 0 6.2 6.2z" stroke="{purple}" fill="{purple}" fill-opacity="{tint}"/>',
    ShapesPane: '<rect x="3.5" y="4" width="17" height="16" rx="2"/><line x1="11.5" y1="4" x2="11.5" y2="20"/><rect x="5.8" y="6.8" width="3.5" height="3.5" rx="0.7" stroke="{gold}" fill="{gold}" fill-opacity="{tint_s}"/><circle cx="7.55" cy="15.5" r="1.9" stroke="{blue}" fill="{blue}" fill-opacity="{tint_s}"/><line x1="14.2" y1="8.8" x2="18" y2="8.8"/><line x1="14.2" y1="12.5" x2="17.2" y2="12.5"/>',
    PropsPane: '<rect x="3.5" y="4" width="17" height="16" rx="2" fill="{blue}" fill-opacity="{tint}"/><line x1="7" y1="9" x2="17" y2="9"/><circle cx="10" cy="9" r="1.6" stroke="{blue}" fill="{surface}"/><line x1="7" y1="15" x2="17" y2="15"/><circle cx="14.5" cy="15" r="1.6" stroke="{teal}" fill="{surface}"/>',
    ProjectPane: '<path d="M3.5 6.5a2 2 0 0 1 2-2h4.2l1.8 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-11z" fill="{pink}" fill-opacity="{tint}"/><path d="M3.5 9.5h17" stroke="{pink}"/><rect x="7" y="12.5" width="4.5" height="4" rx="0.7" stroke="{blue}" fill="{blue}" fill-opacity="{tint_s}"/><line x1="13.5" y1="14.5" x2="17.5" y2="14.5" stroke="{pink}"/>'
  };

  var RIBBON_TABS = {
    Home: [
      { title: "Clipboard", items: [["Paste", "Paste"], ["Copy", "Copy"], ["Cut", "Cut"], ["FormatPainter", "Format"]] },
      { title: "Tools", items: [["Pointer", "Select", true], ["Connector", "Connector"], ["TextBox", "Text"], ["Equation", "Equation"], ["Rect", "Rect"], ["Ellipse", "Ellipse"], ["Polyline", "Polyline"], ["Dimension", "Dimension"]] },
      { title: "Shape Styles", items: [["FillColor", "Fill"], ["Effects", "Effects"], ["AlignLeft", "Align"]] }
    ],
    Insert: [
      { title: "Pages", items: [["NewPage", "New Page"]] },
      { title: "Illustrations", items: [["Picture", "Picture"], ["Crop", "Crop"], ["EmfToShapes", "EMF\u2192Shapes"]] },
      { title: "Diagram Parts", items: [["TableGrid", "Table"], ["Callout", "Callout"], ["EquationBig", "Equation"]] }
    ],
    Design: [
      { title: "Journal & Slide Presets", items: [["PageSize", "Page Size"], ["Orientation", "Orient"], ["FitDrawing", "Fit Page"], ["AutoSize", "Auto Size"]] },
      { title: "Themes & Scale", items: [["ColorTheme", "Themes"], ["DocFonts", "Fonts"], ["ScaleRuler", "Scale 1:50"]] }
    ],
    Arrange: [
      { title: "Align & Order", items: [["AlignLeft", "Align"], ["DistributeH", "Distribute"], ["BringFront", "Front"], ["RotateCw", "Rotate"], ["FlipH", "Flip"]] },
      { title: "Group & Merge", items: [["Group", "Group"], ["MergeUnion", "Merge"], ["AutoLayout", "Auto Layout"]] }
    ],
    View: [
      { title: "Show & Drafting Aids", items: [["Ruler", "Ruler", true], ["Grid", "Grid"], ["Guides", "Guides"], ["Snap", "Snap", true], ["Glue", "Glue", true]] },
      { title: "Zoom & Panes", items: [["ZoomFit", "Fit"], ["Zoom100", "100%"], ["LayersPane", "Layers"], ["AssistantPane", "Assistant"], ["ThemeToggle", "Theme"]] }
    ]
  };

  var SHOWCASE_ICONS = [
    { id: "CopyEmf", label: "Copy EMF", hue: "teal" },
    { id: "OfficeEditable", label: "Editable Office", hue: "orange" },
    { id: "EquationBig", label: "Equation", hue: "purple" },
    { id: "Picture", label: "Picture", hue: "green" },
    { id: "ScaleRuler", label: "Scale 1:50", hue: "gold" },
    { id: "Crop", label: "Crop", hue: "red" },
    { id: "FillColor", label: "Fill Colour", hue: "pink" },
    { id: "Connector", label: "Connector", hue: "teal" },
    { id: "AutoSize", label: "Auto Size", hue: "green" },
    { id: "MergeUnion", label: "Merge Shapes", hue: "purple" },
    { id: "Glue", label: "Glue Target", hue: "orange" },
    { id: "Snap", label: "Snap Magnet", hue: "red" },
    { id: "ProjectPane", label: "Project Pane", hue: "pink" },
    { id: "AssistantPane", label: "AI Assistant", hue: "purple" },
    { id: "Dimension", label: "Dimension", hue: "gold" },
    { id: "EmfToShapes", label: "EMF to Shapes", hue: "blue" },
    { id: "Pointer", label: "Pointer Tool", hue: "blue" },
    { id: "AutoLayout", label: "Auto Layout", hue: "teal" }
  ];

  var HUES = [
    { id: "all", label: "All 8 Hues" },
    { id: "blue", label: "Blue", hex: "#2563EB" },
    { id: "teal", label: "Teal", hex: "#0D9488" },
    { id: "green", label: "Green", hex: "#16A34A" },
    { id: "orange", label: "Orange", hex: "#EA580C" },
    { id: "purple", label: "Purple", hex: "#7C3AED" },
    { id: "gold", label: "Gold", hex: "#D97706" },
    { id: "red", label: "Red", hex: "#DC2626" },
    { id: "pink", label: "Pink", hex: "#DB2777" }
  ];

  var currentRibbonTab = "Home";
  var currentHue = "all";

  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function renderIconSvg(name, paletteKey) {
    var key = !paletteKey || paletteKey === "auto" ? currentTheme() : paletteKey;
    var p = PALETTES[key] || PALETTES.light;
    var body = ICONS[name] || ICONS.Rect;
    for (var token in p) {
      if (Object.prototype.hasOwnProperty.call(p, token)) {
        body = body.split("{" + token + "}").join(p[token]);
      }
    }
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" ' +
      'fill="none" stroke="' + p.ink + '" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">' +
      body +
      "</svg>"
    );
  }

  function renderStaticIcons() {
    var nodes = document.querySelectorAll("[data-icon]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      el.innerHTML = renderIconSvg(el.getAttribute("data-icon"), el.getAttribute("data-palette"));
    }
  }

  function renderRibbon(tab) {
    currentRibbonTab = tab;
    var tabs = document.querySelectorAll("[data-rtab]");
    for (var i = 0; i < tabs.length; i++) {
      var btn = tabs[i];
      var isCurrent = btn.getAttribute("data-rtab") === tab;
      btn.classList.toggle("is-active", isCurrent);
      btn.setAttribute("aria-selected", isCurrent ? "true" : "false");
    }

    var container = document.getElementById("ribbonContent");
    if (!container) return;
    var groups = RIBBON_TABS[tab] || [];
    container.innerHTML = groups
      .map(function (g) {
        var buttons = g.items
          .map(function (item) {
            var iconName = item[0];
            var label = item[1];
            var active = item[2];
            return (
              '<div class="ribbon-item' + (active ? " is-active" : "") + '">' +
              '<span class="ribbon-ico">' + renderIconSvg(iconName, "auto") + "</span>" +
              '<span class="ribbon-lbl">' + label + "</span>" +
              "</div>"
            );
          })
          .join("");
        return (
          '<div class="ribbon-group">' +
          '<div class="ribbon-items">' + buttons + "</div>" +
          '<div class="ribbon-group-title">' + g.title + "</div>" +
          "</div>"
        );
      })
      .join("");
  }

  function renderHueFilters() {
    var bar = document.getElementById("hueFilterBar");
    if (!bar) return;
    bar.innerHTML = HUES.map(function (h) {
      var active = h.id === currentHue;
      var dot = h.hex ? '<span class="hue-dot" style="background:' + h.hex + '"></span>' : "";
      return (
        '<button type="button" class="hue-pill' + (active ? " is-active" : "") + '" data-hue="' + h.id + '">' +
        dot +
        "<span>" + h.label + "</span>" +
        "</button>"
      );
    }).join("");
  }

  function renderIconGallery() {
    var grid = document.getElementById("iconGalleryGrid");
    if (!grid) return;
    var list = currentHue === "all"
      ? SHOWCASE_ICONS
      : SHOWCASE_ICONS.filter(function (item) { return item.hue === currentHue; });
    grid.innerHTML = list
      .map(function (item) {
        return (
          '<div class="icon-tile">' +
          '<span class="icon-tile-svg">' + renderIconSvg(item.id, "auto") + "</span>" +
          '<span class="icon-tile-lbl">' + item.label + "</span>" +
          "</div>"
        );
      })
      .join("");
  }

  function setMcpOs(os) {
    var winBtn = document.getElementById("mcpWinBtn");
    var macBtn = document.getElementById("mcpMacBtn");
    var box = document.getElementById("mcpCmdBox");
    if (!winBtn || !macBtn || !box) return;
    var isWin = os !== "mac";
    winBtn.classList.toggle("is-active", isWin);
    macBtn.classList.toggle("is-active", !isWin);
    box.textContent = isWin
      ? 'claude mcp add vellum -- "%LOCALAPPDATA%\\Programs\\Vellum\\vellum-mcp.exe"'
      : "claude mcp add vellum -- /Applications/Vellum.app/Contents/MacOS/vellum-mcp";
  }

  function init() {
    renderStaticIcons();
    renderRibbon(currentRibbonTab);
    renderHueFilters();
    renderIconGallery();
    setMcpOs("win");

    document.addEventListener("click", function (e) {
      var rtab = e.target.closest("[data-rtab]");
      if (rtab) {
        renderRibbon(rtab.getAttribute("data-rtab"));
        return;
      }
      var hueBtn = e.target.closest("[data-hue]");
      if (hueBtn) {
        currentHue = hueBtn.getAttribute("data-hue");
        renderHueFilters();
        renderIconGallery();
        return;
      }
      var mcpOsBtn = e.target.closest("[data-mcp-os]");
      if (mcpOsBtn) {
        setMcpOs(mcpOsBtn.getAttribute("data-mcp-os"));
        return;
      }
      var copyBtn = e.target.closest("#copyMcpBtn");
      if (copyBtn) {
        var box = document.getElementById("mcpCmdBox");
        if (box && navigator.clipboard) {
          navigator.clipboard.writeText(box.textContent).catch(function () {});
        }
        copyBtn.textContent = "Copied \u2713";
        setTimeout(function () {
          copyBtn.textContent = "Copy command";
        }, 1400);
      }
    });

    window.addEventListener("vellum-theme-change", function () {
      renderStaticIcons();
      renderRibbon(currentRibbonTab);
      renderIconGallery();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
