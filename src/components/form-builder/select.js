import React, {useEffect, useState} from 'react';
import TextField from '@material-ui/core/TextField';
import Autocomplete from '@material-ui/lab/Autocomplete';
import {Box} from "@material-ui/core";
import {Controller} from "react-hook-form";

export default function SelectField(
    {
        watch, label, options, setValue, name, errors, optionValue='value', takeValues, setTakeValues,
        optionTitle='title', defaultValue=true, validators, control
    }) {
    const [value, setValueSelect] = useState(watch(name) || defaultValue);
    const [gridIdValue, setGridIdValue] = useState(watch('gridId'));

    useEffect(()=>{
        const val = options.filter(option => option[optionValue] === watch(name));
        if (val.length > 0)
            setValueSelect(val[0]);
    },[options, watch(name)])

    useEffect(() => {
        setGridIdValue(watch('gridId'));
    }, [watch('gridId')]);

    return (
        <Box>
            {value && <Controller
                name={name}
                control={control}
                defaultValue={options.find(e=> e[optionValue] === defaultValue)?.[optionValue] || defaultValue}
                rules={validators}
                render={({ field }) => <Autocomplete
                    value={value[optionValue]}
                    defaultValue={options.find(e=> e[optionValue] === defaultValue)?.[optionValue] || defaultValue}
                    onChange={(e, v) => {
                        let value = optionValue && v?.hasOwnProperty(optionValue) ? v[optionValue] : v;
                        setValue(name, value);
                        setValueSelect(v || []);
                        setTakeValues({...takeValues, [name]: value})
                    }}
                    id={name}
                    options={options}
                    getOptionLabel={(option) => String(option[optionTitle] || options.find(o => o[optionValue] === option)?.[optionTitle] || 'Selecionar')}
                    renderInput={(params) => <TextField
                        {...params}
                        label={label}
                        error={!!errors[name]}
                        helperText={errors[name]?.message}
                        variant="outlined"
                    />}
                />}
            />}
        </Box>
    );
}
