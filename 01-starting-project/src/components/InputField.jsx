export default function InputField({ label, setHandler }) {

	function handleChange(e){
		try{
			setHandler(Number(e.target.value));
		}catch(err){
			console.log(err);
		}
		
	}

	return (
		<div>
			<label htmlFor="">{label}</label>
			<input type="number" onChange={handleChange}/>
		</div>
	);
}
