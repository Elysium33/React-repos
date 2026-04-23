import { useState } from "react";
import Header from "./components/Header";
import ResultsTable from "./components/ResultsTable";
import ValueInput from "./components/ValueInput";
import { calculateInvestmentResults, formatter } from "./util/investment";

function App() {
	const [initialInvestment, setInitialInvestment] = useState(0);
	const [annualInvestment, setAnnualInvestment] = useState(0);
	const [expectedReturn, setExpectedReturn] = useState(0);
	const [duration, setDuration] = useState(0);

	const handlers = {
		setInitialInvestment,
		setAnnualInvestment,
		setExpectedReturn,
		setDuration,
	};

	const annualData = calculateInvestmentResults({
		initialInvestment,
		annualInvestment,
		expectedReturn,
		duration,
	});
	//console.log(annualData[0]);

	return (
		<>
			<Header />
			<ValueInput
				handlers={handlers}
			/>

			<ResultsTable annualData={annualData} initialInvestment={initialInvestment} annualInvestment={annualInvestment} />
		</>
	);
}

export default App;
