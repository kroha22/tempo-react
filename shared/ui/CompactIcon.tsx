/** Decorative line icons; the adjacent text supplies the accessible name. */
export function CompactIcon({name}:{name:"profile"|"save"|"speech"|"award"|"book"|"words"|"check"}){
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {name==="check"&&<path d="m5 12 4 4L19 6"/>}
    {name==="profile"&&<><circle cx="12" cy="7" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/></>}
    {name==="save"&&<><path d="M4 3h13l4 4v14H3V3Z M7 3v6h10V3 M7 21v-8h10v8"/></>}
    {name==="speech"&&<><path d="m11 4-6 4H2v8h3l6 4V4Z M15 8a6 6 0 0 1 0 8 M19 4a11 11 0 0 1 0 16"/></>}
    {name==="award"&&<path d="m12 3 3 6 6 1-4.5 4.5 1 6.5-5.5-3-5.5 3 1-6.5L3 10l6-1Z"/>}
    {name==="book"&&<><path d="M12 5C9 3 5 3 2 4v15c3-1 7-1 10 1 3-2 7-2 10-1V4c-3-1-7-1-10 1Z M12 5v15"/></>}
    {name==="words"&&<><rect x="3" y="3" width="14" height="16" rx="3"/><path d="M8 7h5M8 11h5M8 15h3M20 7v12a3 3 0 0 1-3 3H7"/></>}
  </svg>;
}
