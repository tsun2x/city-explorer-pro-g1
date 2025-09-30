import React from 'react'


export default function Pagination({ page, totalPages, onChange }){
const p = Number(page) || 1
const items = []
for (let i = 1; i <= totalPages; i++) items.push(i)


return (
<div className="pagination">
<button disabled={p===1} onClick={()=>onChange(p-1)}>Prev</button>
{items.map(i=> (
<button key={i} onClick={()=>onChange(i)} aria-current={i===p? 'page': undefined}>
{i}
</button>
))}
<button disabled={p===totalPages} onClick={()=>onChange(p+1)}>Next</button>
</div>
)
}