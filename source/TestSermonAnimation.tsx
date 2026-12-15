export default function TestSermonAnimation({time}:{time:number}){
 const position=Math.max(0,Math.min(10,time));
 return <figure aria-label="Playback diagnostic animation" style={{margin:'1rem 0'}}>
  <div style={{height:'8rem',position:'relative',overflow:'hidden',borderRadius:'.75rem',background:'linear-gradient(130deg,#103044,#24746f)'}}>
   <div aria-hidden="true" style={{position:'absolute',top:'50%',left:'5%',width:'90%',height:'2px',background:'#a8ddd4'}}/>
   <div aria-hidden="true" style={{position:'absolute',top:'50%',left:`${5+position*9}%`,width:'1rem',height:'1rem',borderRadius:'50%',background:'#f4fff5',transform:'translate(-50%,-50%)'}}/>
  </div>
 </figure>;
}
