import {useState} from "react";
import {CAMPAIGNS} from "../data/campaignData";
import CampaignTable from "../components/CampaignTable";
import {Dialog,DialogTitle,DialogContent,DialogActions,Button, TextField} from "@mui/material";
import EditDialog from "../components/EditDialog";
import AddDialog from "../components/AddDialog";
import {MenuItem,Box} from "@mui/material";
import {Paper} from "@mui/material";

export default function Dashboard(){

    const[campaigns,setCampaigns] = useState(CAMPAIGNS);

    const[deleteID,setDeleteId] = useState(null);
    const[openConfirm,setOpenConfirm] = useState(false);

    const[openEdit,setOpenEdit] = useState(false);
    const[selectedCampaign,setSelectedCampaign] = useState(null);

    const[openAdd,setOpenAdd] = useState(false);

    const[searchText,setSearchText] = useState("");
    const[statusFilter,setStatusFilter] = useState("");
    const[minBudget,setMinBudget] = useState("");

    const filteredCampaigns = campaigns.filter((c) =>{
        const matchesSearch = c.name.toLowerCase().includes(searchText.toLowerCase());

        const matchesStatus = statusFilter ? c.status === statusFilter : true;

        const matchesBudget = minBudget ? c.budget > Number(minBudget) : true;

        return matchesSearch && matchesStatus && matchesBudget;
        

    });


    const handleDeleteRequest = (id)=>{
        setDeleteId(id);
        setOpenConfirm(true);
    }




    const handleConfirmDelete = ()=>{
        setCampaigns(prev=>prev.filter(c => c.id !== deleteID));
        setOpenConfirm(false);
    }

    const handleEditRequest = (campaign)=>{
        setSelectedCampaign(campaign);
        setOpenEdit(true);

    }

    const handleUpdateRequest = (updatedCampaign)=>{
        setCampaigns(prev => prev.map(c=> c.id === updatedCampaign.id ? updatedCampaign : c));
        setOpenEdit(false);
    }

    const handleAddCampaign = (newCampaign)=>{
        const campaignWithData = {
            ...newCampaign,
            id: Date.now(),
            createdAt: new Date().toISOString().split("T")[0] 

        }

        setCampaigns(prev => [...prev, campaignWithData]);
        setOpenAdd(false);

    }
   

    return (
        <>
        <Box sx={{
            backgroundColor:"#f4f6f8",
            minHeight: "100vh",
            width:"100%",
            padding: 3
        }}
        >
         <Paper
         elevation={3}
         sx={{padding:3,borderRadius:3, width:"180vh"}}>

        <Box
        display="flex"
        gap={2}
        mb={2}
        alignItems="center"
        flexWrap="wrap"
        >
            <TextField
            label="Search Campaign"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            />

            <TextField
            select
            label="Status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            sx={{minWidth:150}}
            >
                <MenuItem value="">ALL</MenuItem>
                <MenuItem value="Enabled">Enabled</MenuItem>
                <MenuItem value="Paused">Paused</MenuItem>
            </TextField>

            <TextField
            label="Minimum Budget"
            value={minBudget}
            type="number"
            onChange={(e) => setMinBudget(e.target.value)}
            />

        </Box>

        <Button variant="contained" onClick={() =>setOpenAdd(true)} sx={{mb:2}}>
            Add Campaign
        </Button>
        
        <CampaignTable rows={filteredCampaigns} onDelete={handleDeleteRequest} onEdit={handleEditRequest}/>
        </Paper>
        <Dialog open ={openConfirm} onClose={() => setOpenConfirm(false)}>
            <DialogTitle>Confirm Delete</DialogTitle>
            <DialogContent>
                The Campaign will be delete, Please Confirm
            </DialogContent>
            <DialogActions>
                <Button onClick={() =>setOpenConfirm(false)}>
                    Cancel
                </Button>
                <Button onClick={handleConfirmDelete} color="error">
                    Delete
                </Button>
            </DialogActions>
        </Dialog>

        <EditDialog
        open={openEdit}
        campaign={selectedCampaign}
        onSave={handleUpdateRequest}
        onClose={() =>setOpenEdit(false)}
        />

        <AddDialog
        open = {openAdd}
        onSave={handleAddCampaign}
        onClose={()=> setOpenAdd(false)}
        />
        </Box>

        </>
    )
}