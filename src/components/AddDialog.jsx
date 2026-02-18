import {Dialog,DialogTitle,DialogContent,DialogActions,Button} from "@mui/material";
import {TextField,MenuItem} from "@mui/material";
import {useState} from "react";

export default function AddDialog({open,onSave,onClose}){

    const[formData,setFormData] = useState({
        name:"",
        status:"",
        budget:"",
        spend:"",
        acos:""
    });

    return (
        <Dialog open={open} onClose={onClose} fullWidth>
            <DialogTitle>Add another Campaign</DialogTitle>
            <DialogContent>
                <TextField
                label="Name"
                fullWidth
                margin="dense"
                value={formData.name}
                onChange={(e) =>{
                    setFormData({...formData, name:e.target.value});
                }}
                />

                <TextField
                select
                label="Status"
                fullWidth
                margin="normal"
                value={formData.status}
                onChange={(e) =>{
                    setFormData({...formData, status:e.target.value})
                }}
                >
                    <MenuItem value="Enabled">Enabled</MenuItem>
                    <MenuItem value="Paused">Paused</MenuItem>
                </TextField>

                <TextField
                label="Budget"
                type="number"
                fullWidth
                margin="dense"
                value={formData.budget}
                onChange={(e) =>{
                    setFormData({...formData, budget:Number(e.target.value)})
                }}
                />

                <TextField
                label="Spend"
                type="number"
                fullWidth
                margin="dense"
                value={formData.spend}
                onChange={(e) =>{
                    setFormData({...formData, spend:Number(e.target.value)})
                }}
                />

                <TextField
                label="ACOS %"
                type ="number"
                fullWidth
                margin = "dense"
                value={formData.acos}
                onChange={(e) =>{
                    setFormData({...formData, acos: Number(e.target.value)})
                }}
                />

            </DialogContent>

            <DialogActions>
                <Button onClick={onClose}>
                    Close
                    </Button>
                <Button onClick={() =>onSave(formData)}>
                    Add Campaign
                </Button>
            </DialogActions>
        </Dialog> 
    );

}