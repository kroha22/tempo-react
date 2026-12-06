/** Original small line drawings; labels beside them remain the accessible names. */
export function ThemeRowIcon({kind="book"}:{kind?:string}){
  const paths:Record<string,string>={
    book:"M12 5C9 3 5 3 2 4v15c3-1 7-1 10 1 3-2 7-2 10-1V4c-3-1-7-1-10 1ZM12 5v15",
    words:"M7 3h12v16H7zM3 7v15h12M10 7h6M10 11h6M10 15h3",
    talk:"M4 4h16v12H9l-5 5V4ZM8 8h8M8 12h5",
    home:"m2 11 10-8 10 8M5 10v11h14V10M10 21v-7h4v7",
    time:"M12 7v6l4 2M8 2h8M12 2v3M20 5l-2 2",
    school:"M5 8h14l2 13H3L5 8ZM8 8V5a4 4 0 0 1 8 0v3M8 13h8M8 17h8",
    weather:"M5 18a4 4 0 1 1 1-8 6 6 0 0 1 11-2 5 5 0 0 1 1 10H5ZM8 21v1M13 21v1",
    food:"M4 7h12v9a5 5 0 0 1-10 0V7ZM16 8h3a3 3 0 0 1 0 6h-3M4 22h15M8 2v2M12 2v2",
    person:"M4 22v-3a8 8 0 0 1 16 0v3M8 6a4 4 0 1 0 8 0 4 4 0 1 0-8 0",
    city:"M3 22V8h7v14M10 22V3h10v19M6 11v2M6 16v2M14 7h2M14 12h2M14 17h2",
    practice:"M5 3h14v18H5ZM8 8l2 2 5-4M8 15h8M8 18h5",
    letters:"M3 19 8 5l5 14M5 14h6M16 19V9h5M16 14h4",
  };
  return <span className="theme-row-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={paths[kind]??paths.book}/>{kind==="time"&&<circle cx="12" cy="14" r="8"/>}</svg></span>;
}
export function resourceIcon(href:string,words=false){return words?"words":/reading/.test(href)?"letters":/introduction|chain=/.test(href)?"talk":/home|house/.test(href)?"home":/clothing/.test(href)?"weather":/time/.test(href)?"time":/food/.test(href)?"food":/body/.test(href)?"person":/school|work-study/.test(href)?"school":/city/.test(href)?"city":/practice|lessons|step/.test(href)?"practice":"book";}
