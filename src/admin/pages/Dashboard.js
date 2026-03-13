import React from "react";
import { Grid, Card, CardContent, Typography } from "@mui/material";

const stats = [
{ title:"Total Products", value:120 },
{ title:"Total Orders", value:80 },
{ title:"Total Customers", value:45 },
{ title:"Total Sales", value:"₹1,25,000" }
];

function Dashboard(){

return(

<div>

<Typography variant="h4" gutterBottom>
Dashboard
</Typography>

<Grid container spacing={3}>

{stats.map((item,index)=>(

<Grid item xs={12} md={3} key={index}>

<Card elevation={3}>

<CardContent>

<Typography variant="h6">
{item.title}
</Typography>

<Typography variant="h4" color="primary">
{item.value}
</Typography>

</CardContent>

</Card>

</Grid>

))}

</Grid>

</div>

);

}

export default Dashboard;