import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import {Chip} from "@material-ui/core";

const useStyles = makeStyles((theme) => ({
    w100: {width: '100% !important' },
    veryLow: { background: '#ff0023'},
    low: { background: '#ff6e3b'},
    medium: { background: '#fffc74'},
    high: { background: '#9afd71'},
    veryHigh: { background: '#33ae67'},
}));

export default function ChemicalBar({indexClass, legend=false, chipLabel}) {
    const classes = useStyles();
    let classConfigs = [classes[indexClass]]

    if (legend)
        classConfigs.push(classes.w100)

    return (
        <Chip
            size={'small'}
            className={classConfigs}
            label={chipLabel}
            />
    );
}
