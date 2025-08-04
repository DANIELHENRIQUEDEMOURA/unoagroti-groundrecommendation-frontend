import React from 'react';
import {Card, CardContent, Grid, Typography} from "@material-ui/core";
import ChemicalBar from "./chemical-bar";

export default function ChemicalRecommendation ({data}) {
    
    const chemicalInterpretation = data?.chemicalInterpretation || {};

    const prepClassifierValue = (value) => {
        switch (value) {
            case 'very_low':
                return 'veryLow';
            case 'very_high':
                return 'veryHigh';
            default:
                return value;
        }
    }
    const prepClassifierLabel = (value) => {
        switch (value) {
            case 'very_low':
                return 'Muito baixo';
            case 'low':
                return 'Baixo';
            case 'medium':
                return 'Médio';
            case 'high':
                return 'Alto';
            case 'very_high':
                return 'Muito alto';
            default:
                return value;
        }
    }

    return (
        <Card>
            <CardContent>
                <Typography variant={'h5'}>
                    Interpretação Química
                </Typography>
                <Grid container spacing={2}>
                    <Grid item xs={12}>
                        <Grid container spacing={2}>
                            <Grid item>
                                <Typography>Muito baixo</Typography>
                                <ChemicalBar chipLabel={'Muito baixo'} indexClass={'veryLow'} legend />
                            </Grid>
                            <Grid item>
                                <Typography>Baixo</Typography>
                                <ChemicalBar chipLabel={'Baixo'} indexClass={'low'} legend />
                            </Grid>
                            <Grid item>
                                <Typography>Médio</Typography>
                                <ChemicalBar chipLabel={'Médio'} indexClass={'medium'} legend />
                            </Grid>
                            <Grid item>
                                <Typography>Alto</Typography>
                                <ChemicalBar chipLabel={'Alto'} indexClass={'high'} legend />
                            </Grid>
                            <Grid item>
                                <Typography>Muito alto</Typography>
                                <ChemicalBar chipLabel={'Muito alto'} indexClass={'veryHigh'} legend />
                            </Grid>
                        </Grid>
                    </Grid>

                    <Grid item xs={12} md={6}>
                        <Typography>Argila:</Typography>
                        <ChemicalBar
                            chipLabel={
                                chemicalInterpretation.clayClass === 1 ? 'Muito alto' :
                                    chemicalInterpretation.clayClass === 2 ? 'Alto' :
                                        chemicalInterpretation.clayClass === 3 ? 'Médio' : 'Baixo'
                            }
                             indexClass={
                                chemicalInterpretation.clayClass === 1 ? 'veryHigh' :
                                chemicalInterpretation.clayClass === 2 ? 'high' :
                                chemicalInterpretation.clayClass === 3 ? 'medium' : 'low'
                            } />
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Typography>Ctc:</Typography>
                        <ChemicalBar
                            chipLabel={prepClassifierLabel(chemicalInterpretation.ctcClass)}
                             indexClass={prepClassifierValue(chemicalInterpretation.ctcClass)} />
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Typography>Potássio:</Typography>
                        <ChemicalBar chipLabel={prepClassifierLabel(chemicalInterpretation.potassiumClass)} indexClass={prepClassifierValue(chemicalInterpretation.potassiumClass)}/>
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Typography>Matéria orgânica:</Typography>
                        <ChemicalBar chipLabel={prepClassifierLabel(chemicalInterpretation.organicMatterClass)} indexClass={prepClassifierValue(chemicalInterpretation.organicMatterClass)} />
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Typography>Fósforo:</Typography>
                        <ChemicalBar chipLabel={prepClassifierLabel(chemicalInterpretation.phosphorClass)} indexClass={prepClassifierValue(chemicalInterpretation.phosphorClass)} />
                    </Grid>
                </Grid>
            </CardContent>
        </Card>
        // <ResponsiveContainer width="100%" height="100%">

        // </ResponsiveContainer>
    );

}
