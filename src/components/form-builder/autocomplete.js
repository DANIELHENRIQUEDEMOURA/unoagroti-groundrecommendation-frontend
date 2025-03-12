// *https://www.registers.service.gov.uk/registers/country/use-the-api*
import fetch from 'cross-fetch';
import React, {useCallback, useEffect, useState} from 'react';
import TextField from '@material-ui/core/TextField';
import Autocomplete from '@material-ui/lab/Autocomplete';
import CircularProgress from '@material-ui/core/CircularProgress';
import {makeStyles} from "@material-ui/core/styles";
import ApiService from "../../service";
import { Controller } from "react-hook-form";

const useStyles = makeStyles((theme) => ({
    w100: {
        width: '100%'
    },
}));


export default function AutoCompleteField(
{
    defaultValue,
    optionKey,
    watch,
    label,
    name,
    path,
    setValue,
    validators={},
    control,
    errors, takeValues, setTakeValues,
    valueToSend=''
}
) {
    const [open, setOpen] = useState(false);
    const [options, setOptions] = useState([]);
    const [value, setValueAutoComplete] = useState(watch(name));
    const [inputValue, setInputValue] = useState();
    const [loading, setLoading] = useState(false);
    const classes = useStyles();
    
    const updateAutoComplete = async (val) => {
        if (!val || val?.length < 3) return "";

        setOpen(true);
        setLoading(true);
        const result = await ApiService.get(`${path}?${optionKey}=${val}`);
        setLoading(false);
        if (result?.status !== 200 || result?.data?.data?.length === 0) return;
        setOptions(result.data.data);
    }

    const onClose = () => {
        setOpen(false);
        if (value){
            setValue(name, value);
        }
    }

    useEffect(() => {
        if(valueToSend) {
            setValueAutoComplete(defaultValue[valueToSend]);
        } else {
            setValueAutoComplete(defaultValue);
        }
        setOpen(false);
    }, [defaultValue]);

    if (value && value !== value)
        setValue(name, value);

    return (
        <> 
            <Controller
                name={name}
                control={control}
                defaultValue={value}
                rules={validators}
                render={({ field }) => <Autocomplete
                    value={defaultValue}
                    onInputChange={(event, newInputValue) => {
                        setInputValue(newInputValue);
                        updateAutoComplete(newInputValue);
                    }}
                    onChange={(event, newValue) => {
                        if(valueToSend) {
                            setValue(name, newValue[valueToSend]);
                        } else {
                            setValue(name, newValue);
                        }
                        setValueAutoComplete(newValue);
                        setTakeValues({...takeValues, [name]: newValue})
                    }}
                    className={classes.w100}
                    open={open}
                    onClose={()=>onClose()}
                    getOptionSelected={(option, value) => option.name === value.name}
                    getOptionLabel={(option) => option[optionKey]}
                    options={options.map(option => {
                        return {
                            ...option,
                            name: option[optionKey] || ''
                        }
                    })}
                    loading={loading}
                    renderInput={(params) => {
                        return (
                            <TextField
                                {...params}
                                label={label}
                                variant="outlined"
                                error={!!errors[name]}
                                helperText={errors[name]?.message}
                                InputProps={{
                                    ...params.InputProps,
                                    endAdornment: (
                                        <React.Fragment>
                                            {loading ? <CircularProgress color="inherit" size={20} /> : null}
                                            {params.InputProps.endAdornment}
                                        </React.Fragment>
                                    ),
                                }}
                            />
                        )
                    }}
                />}
            />
        </>
    );
}
