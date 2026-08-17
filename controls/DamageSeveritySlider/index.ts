import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { DamageSlider, IDamageSliderProps } from "./DamageSlider";

export class DamageSeveritySlider implements ComponentFramework.ReactControl<
	IInputs,
	IOutputs
> {
	private theComponent: ComponentFramework.ReactControl<IInputs, IOutputs>;
	private notifyOutputChanged: () => void;
	private currentValue: number;

	// Usunięty pusty konstruktor, aby ESLint nie narzekał na no-empty-function

	public init(
		context: ComponentFramework.Context<IInputs>,
		notifyOutputChanged: () => void,
		state: ComponentFramework.Dictionary,
		container: HTMLDivElement,
	): void {
		this.notifyOutputChanged = notifyOutputChanged;
		// Poprawka: używamy operatora ?? zamiast ||
		this.currentValue = context.parameters.damageValue.raw ?? 0;
	}

	public updateView(
		context: ComponentFramework.Context<IInputs>,
	): React.ReactElement {
		if (context.parameters.damageValue.raw != null) {
			this.currentValue = context.parameters.damageValue.raw;
		}

		const props: IDamageSliderProps = {
			value: this.currentValue,
			onChange: this.onChange.bind(this),
		};

		return React.createElement(DamageSlider, props);
	}

	private onChange(newValue: number): void {
		this.currentValue = newValue;
		this.notifyOutputChanged();
	}

	public getOutputs(): IOutputs {
		return {
			damageValue: this.currentValue,
		};
	}

	public destroy(): void {
		// Metoda czyszcząca
	}
}
