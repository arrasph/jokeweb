const c=document.getElementById("content");
const shiftSlider=document.getElementById("shift");
shiftSlider.addEventListener("input",(e)=>{
	const currentShift=Number(e.target.value);
	document.getElementById("sld").innerText="Shift: "+currentShift;
})
function shifter(original, shift){
	let plainList=Array.from(original);
	let res=""
	plainList.forEach(n=>{
		let r=n
		if("0123456789".includes(n)){
			r=Number(n)+Number(shift);
		}
		res+=r;
	})
	return res
}

function clicked(){
	let result=shifter(c.value, shiftSlider.value);
	document.getElementById("res").innerText=result;
}