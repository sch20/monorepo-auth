import React from 'react';


type Props = React.PropsWithChildren<{ title: string }>;


export default function Form({ title, children }: Props) {
return (
<div style={{ border: '1px solid #eee', borderRadius: 8, padding: 16 }}>
<h2 style={{ marginTop: 0 }}>{title}</h2>
{children}
</div>
);
}