import InputField from "./InputField";

export default function ValueInput({ handlers }) {
	return (
		<div id="user-input">
			<div className="input-group">
				<InputField
					label="Initial Investment"
					setHandler={handlers.setInitialInvestment}
				/>
				<InputField
					label="Annual Investment"
					setHandler={handlers.setAnnualInvestment}
				/>
			</div>
			<div className="input-group">
				<InputField
					label="Expected Return"
					setHandler={handlers.setExpectedReturn}
				/>
				<InputField label="Duration" setHandler={handlers.setDuration} />
			</div>
		</div>
	);
}
