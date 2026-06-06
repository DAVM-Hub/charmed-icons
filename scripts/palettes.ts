export type Palette = typeof basePalette;

/// keep-sorted
export const basePalette = {
	blue: "#5D80FF",
	blueFolder: "#4D72F7",
	blueFolderAlt: "#94BAFF",
	darkRed: "#762F35",
	darkTeal: "#354763",
	gray: "#9595AC",
	grayFolder: "#7E7E92",
	grayFolderAlt: "#BEBED1",
	green: "#84D877",
	magenta: "#F269A4",
	magentaFolder: "#FF519C",
	magentaFolderAlt: "#FF8CC7",
	nodeFolderAlt: "#7CD379",
	orange: "#FF845B",
	orangeFolder: "#FD7334",
	orangeFolderAlt: "#FFA366",
	peach: "#FFDDC8",
	pink: "#EEA8E3",
	purple: "#AB7AFF",
	purpleFolder: "#9B61FF",
	purpleFolderAlt: "#BDA1FF",
	red: "#FF5B78",
	redFolder: "#FF4466",
	redFolderAlt: "#FF8197",
	seafoam: "#41C09C",
	seafoamFolder: "#0CB081",
	seafoamFolderAlt: "#7FD2BB",
	teal: "#5CBAFD",
	tealFolder: "#30A6F9",
	tealFolderAlt: "#83C2FE",
	white: "#BEBED1",
	yellow: "#FFAD4C",
	yellowFolder: "#FF9B20",
	yellowFolderAlt: "#FFC076",
};

/// keep-sorted
export const lightPalette: Partial<Palette> = {
	blue: "#4565d6",
	blueFolderAlt: "#2961C9",
	grayFolderAlt: "#6A6A7D",
	green: "#59b557",
	magenta: "#E8488D",
	magentaFolderAlt: "#DE378D",
	nodeFolderAlt: "#61BA5E",
	orange: "#EE6B41",
	orangeFolderAlt: "#DA5F0D",
	peach: "#E4C1AC",
	pink: "#E990DB",
	purple: "#8e4dff",
	purpleFolderAlt: "#7F5AD4",
	red: "#d1435d",
	redFolderAlt: "#DE3654",
	seafoam: "#24BC91",
	seafoamFolderAlt: "#068E70",
	teal: "#3aa1e8",
	tealFolderAlt: "#1880E0",
	white: "#606074",
	yellow: "#e3881b",
	yellowFolderAlt: "#E08314",
};

/// keep-sorted
export const softPalette: Partial<Palette> = {
	blue: "#708CF2",
	blueFolder: "#5C7DF4",
	blueFolderAlt: "#A2C2FF",
	grayFolder: "#89899F",
	grayFolderAlt: "#BBBBD5",
	green: "#8DD882",
	magenta: "#FB78B1",
	magentaFolder: "#FC64A6",
	magentaFolderAlt: "#FF93CB",
	nodeFolderAlt: "#A4E2A2",
	orange: "#F8906E",
	orangeFolder: "#FA834C",
	orangeFolderAlt: "#FFB27F",
	peach: "#F9E0D1",
	pink: "#F5B1EB",
	purple: "#B085F9",
	purpleFolder: "#A476F4",
	purpleFolderAlt: "#CAB4FF",
	red: "#FF728C",
	redFolder: "#FB607C",
	redFolderAlt: "#FF8EA2",
	seafoam: "#5CCFAE",
	seafoamFolder: "#3CB794",
	seafoamFolderAlt: "#96E4CE",
	teal: "#66AFE3",
	tealFolder: "#4EABEE",
	tealFolderAlt: "#90C9FF",
	yellow: "#FFB55D",
	yellowFolder: "#F9A04D",
	yellowFolderAlt: "#FFCB8D",
};

/// keep-sorted
// Catppuccin Mocha (https://catppuccin.com/palette/). Full remap of every base
// hue to its nearest Mocha color. Folder highlight ("Alt") tones reuse a real
// Catppuccin companion where one exists (Lavender/Sky/Maroon/Flamingo/Rosewater)
// and are a lightened accent only where Catppuccin has no lighter same-hue tone.
export const mochaPalette: Palette = {
	blue: "#89b4fa", // Blue
	blueFolder: "#89b4fa", // Blue
	blueFolderAlt: "#b4befe", // Lavender
	darkRed: "#6e3a44", // Maroon mixed toward Crust (no dark red in Catppuccin)
	darkTeal: "#585b70", // Surface2
	gray: "#9399b2", // Overlay2
	grayFolder: "#7f849c", // Overlay1
	grayFolderAlt: "#bac2de", // Subtext1 (shares base hex with `white`)
	green: "#a6e3a1", // Green
	magenta: "#f5c2e7", // Pink
	magentaFolder: "#f5c2e7", // Pink
	magentaFolderAlt: "#f2cdcd", // Flamingo
	nodeFolderAlt: "#c7edc3", // Green, lightened
	orange: "#fab387", // Peach
	orangeFolder: "#fab387", // Peach
	orangeFolderAlt: "#f5e0dc", // Rosewater
	peach: "#f5e0dc", // Rosewater
	pink: "#f2cdcd", // Flamingo
	purple: "#cba6f7", // Mauve
	purpleFolder: "#cba6f7", // Mauve
	purpleFolderAlt: "#b4befe", // Lavender
	red: "#f38ba8", // Red
	redFolder: "#f38ba8", // Red
	redFolderAlt: "#eba0ac", // Maroon
	seafoam: "#94e2d5", // Teal
	seafoamFolder: "#94e2d5", // Teal
	seafoamFolderAlt: "#b8ece3", // Teal, lightened
	teal: "#74c7ec", // Sapphire
	tealFolder: "#74c7ec", // Sapphire
	tealFolderAlt: "#89dceb", // Sky
	white: "#bac2de", // Subtext1
	yellow: "#f9e2af", // Yellow
	yellowFolder: "#f9e2af", // Yellow
	yellowFolderAlt: "#fbeecb", // Yellow, lightened
};
