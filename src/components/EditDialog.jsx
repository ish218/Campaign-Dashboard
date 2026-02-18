import {Dialog,DialogTitle,DialogContent,DialogActions,Button} from "@mui/material";
import {useState,useEffect} from "react";
import {TextField,MenuItem} from "@mui/material";

export default function EditDialog({open,campaign,onSave,onClose}){

    const[formData,setFormData] = useState({
        name:"",
        status:"",
        budget:"",
        spend:"",
        acos:""

    });

    useEffect(()=>{
        if(campaign)
        {
            setFormData(campaign);
        }
    },[campaign]);
   
   
    return (
        <Dialog open={open} onClose={onClose} fullwidth>
            <DialogTitle>
                Editing the Campaign
            </DialogTitle>
            <DialogContent>
                <TextField
                label="Campaign Name"
                fullWidth
                margin="normal"
                value={formData.name}
                onChange={(e)=>{
                    setFormData({...formData, name:e.target.value})
                }}
                />
                <TextField
                select
                label="Status"
                fullWidth
                margin="normal"
                value = {formData.status}
                onChange={(e) =>{
                    setFormData({...formData, status:e.target.value})
                }}
                >
                    <MenuItem value="Enabled">Enabled</MenuItem>
                    <MenuItem value="Paused">Paused</MenuItem>
                </TextField>
                <TextField
                label="Budget"
                fullWidth
                type="number"
                margin="normal"
                value={formData.budget}
                onChange={(e) =>
                    setFormData({...formData, budget: Number(e.target.value)})
                }
                />
                <TextField
                label="Spend"
                fullWidth
                type="number"
                margin="normal"
                value={formData.spend}
                onChange={(e) =>{
                    setFormData({...formData, spend: Number(e.target.value)})
                }}
                />

                <TextField
                label="ACOS %"
                fullWidth
                type="number"
                margin="normal"
                value = {formData.acos}
                onChange={(e) =>{
                    setFormData({...formData, acos: Number(e.target.value)})
                }}
                />
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose}>
                    Cancel
                </Button>
                <Button onClick={() =>onSave(formData)} variant="contained">
                    Save
                </Button>
            </DialogActions>
        </Dialog>
    );
}