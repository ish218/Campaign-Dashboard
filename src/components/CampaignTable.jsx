import {DataGrid} from "@mui/x-data-grid";
import {Box, IconButton} from "@mui/material";
import {Chip} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

export default function CampaignTable({rows,onDelete,onEdit}){

    const column = [
        {field:"name", headerName:"Name", flex:1},
        {field:"status", headerName:"Status", flex:0.8, renderCell:(params)=>(
            <Chip
            label={params.value}
            color={params.value ==="Enabled"?"success":"error"} 
            size="small"
            />
        )},
        {field:"budget", headerName:"Budget", type:"number", flex:1, renderCell:(params)=>`Rs ${params.value.toLocaleString("en-IN")}`},
        {field:"spend", headerName:"Spend", type:"number", flex:1, renderCell:(params)=>`Rs ${params.value.toLocaleString("en-IN")}`},
        {field:"acos", headerName:"ACOS", type:"number", flex:0.8, renderCell:(params)=>`${params.value} %`},
        {field:"createdAt", headerName:"Created At", flex:1},
        {field:"actions", headerName:"Actions",flex:0.8, sortable:false, renderCell: (params)=>(
            <>
            <IconButton onClick={() => onEdit(params.row)}>
                <EditIcon/>
            </IconButton>
            <IconButton onClick={()=> onDelete(params.row.id)}>
                <DeleteIcon/>
            </IconButton>
            </>
        )}

    ];

    return(
       <Box sx={{ width:"100%" }}>
        <DataGrid
        rows={rows}
        columns={column}
        autoHeight
        disableRowSelectionOnClick
        sx={{
            width: "100%",
            border: "none",
            "& .MuiDataGrid-columnHeaders":{
                backgroundColor: "#f5f5f5",
                fontWeight : 600
            },
            "& .MuiDataGrid-row:hover": {
                backgroundColor:"#f9f9f9"
            }
        }}
        />
       </Box>
    );
}