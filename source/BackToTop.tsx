import {ArrowUp} from 'lucide-react';

// Bottom-player shortcut back to the top of the page (the Owner, 2 December 2026).
export default function BackToTop(){
 return <button type="button" className="back-to-top" aria-label="Scroll to top of page" title="Back to top"
  onClick={()=>{window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}}>
  <ArrowUp size={18}/>
 </button>;
}
