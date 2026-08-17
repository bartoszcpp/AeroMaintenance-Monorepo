import * as React from "react";

export interface IDamageSliderProps {
	value: number;
	onChange: (newValue: number) => void;
}

export const DamageSlider: React.FC<IDamageSliderProps> = ({
	value,
	onChange,
}) => {
	// Precyzyjnie otypowany event handler dla HTML Input
	const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
		const val = parseInt(e.target.value, 10);
		if (!isNaN(val)) {
			onChange(val);
		}
	};

	// Dynamiczna zmiana koloru w zależności od uszkodzenia
	let color = "#107c10"; // Zielony (Sprawne)
	let statusText = "W normie";

	if (value > 75) {
		color = "#a4262c"; // Czerwony (Krytyczne)
		statusText = "Krytyczne uszkodzenie";
	} else if (value > 30) {
		color = "#d83b01"; // Pomarańczowy (Wymaga weryfikacji)
		statusText = "Wymaga inspekcji";
	}

	return (
		<div
			style={{
				padding: "15px",
				fontFamily: "Segoe UI, sans-serif",
				backgroundColor: "#f3f2f1",
				borderRadius: "4px",
			}}
		>
			<label
				style={{
					display: "flex",
					justifyContent: "space-between",
					marginBottom: "10px",
					fontWeight: "600",
				}}
			>
				<span>Stopień degradacji części:</span>
				<span style={{ color: color, fontWeight: "bold" }}>
					{value}% ({statusText})
				</span>
			</label>
			<input
				type='range'
				min='0'
				max='100'
				value={value}
				onChange={handleChange}
				style={{
					width: "100%",
					cursor: "pointer",
					accentColor: color,
				}}
			/>
		</div>
	);
};
