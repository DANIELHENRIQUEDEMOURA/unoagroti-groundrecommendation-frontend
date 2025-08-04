import React from 'react';
import {Box, Card, CardContent, Grid, Typography} from "@material-ui/core";

export default function NpkRecommendation({id, data, soil_analysis}) {

    return (
        <Card>
            <CardContent>
                <Grid container spacing={2}>
                    <Grid item xs={12}>
                        <Box mb={2}>
                            <Typography variant={'h5'}>Recomendação NPK</Typography>
                        </Box>
                        <Typography>Calcário: {data?.limingInterpretation?.limestoneType} {data?.limingInterpretation?.totalLimeToApplyTnHac} T/ha</Typography>
                        {data?.limingInterpretation?.shouldApply && (
                            <Typography color="primary">Aplicação recomendada</Typography>
                        )}
                        <Typography>NPK
                            ({data?.npk?.recommendedFormula?.join('-')}): {data?.npk?.totalFertilizerKgHa} Kg/ha</Typography>
                        {data?.npk?.nitrogen && (
                            <>
                                <Typography>Nitrogênio base: {data?.npk?.nitrogen?.totalBase} Kg/ha</Typography>
                                <Typography>Nitrogênio cobertura: {data?.npk?.nitrogen?.totalCoverage} Kg/ha</Typography>
                            </>
                        )}
                        {data?.npk?.phosphor && (
                            <Typography>Fósforo: {data?.npk?.phosphor} Kg/ha</Typography>
                        )}
                        {data?.npk?.potassium && (
                            <Typography>Potássio: {data?.npk?.potassium} Kg/ha</Typography>
                        )}
                    </Grid>
                </Grid>
            </CardContent>
        </Card>
    )
}
