import { formatter } from "../util/investment";

export default function ResultsTable({
	annualData,
	initialInvestment,
	annualInvestment,
}) {
	const columns = [
		"Year",
		"Investment Value",
		"Interest (Year)",
		"Total Interest",
		"Invested Capital",
	];
	function computeInvestedCapital(initialInvestment, annualInvestment, year) {
		return initialInvestment + annualInvestment * year;
	}

	function computeTotalInterest(investmentValue, investedCapital) {
		return investmentValue - investedCapital;
	}
	return (
		<div id="result">
			<table>
				<thead>
					<tr>
						{columns.map((col) => (
							<th key={col}>{col}</th>
						))}
					</tr>
				</thead>
				<tbody>
					{annualData.map((row) => {
						let investedCapital = computeInvestedCapital(
							initialInvestment,
							annualInvestment,
							row.year,
						);
						let totalInterest = computeTotalInterest(
							row.valueEndOfYear,
							investedCapital,
						);
						return (
							<tr key={row.year}>
								<td>{row.year}</td>
								<td>{formatter.format(row.valueEndOfYear)}</td>
								<td>{formatter.format(row.interest)}</td>
								<td>
									{/*invested capital */}
									{formatter.format(totalInterest)}
								</td>
								<td>{formatter.format(investedCapital)}</td>
							</tr>
						);
					})}
				</tbody>
			</table>
		</div>
	);
}
