import React from 'react';
import { Card, CardContent, Grid, Typography } from "@material-ui/core";
import SoilClassBar from "../soil-class-bar";

export default function IqsRecommendation({ data }) {
    const iqs = data?.iqs || {};
    
    const translateSoilClass = (englishClass) => {
        const translations = {
            'very_low': 'MUITO-BAIXO',
            'low': 'BAIXO', 
            'medium': 'MÉDIO',
            'high': 'ALTO',
            'very_high': 'MUITO-ALTO'
        };
        return translations[englishClass] || englishClass;
    };

    const translateSoilClassLabel = (englishClass) => {
        const translations = {
            'very_low': 'Muito baixo',
            'low': 'Baixo', 
            'medium': 'Médio',
            'high': 'Alto',
            'very_high': 'Muito alto'
        };
        return translations[englishClass] || englishClass;
    };
    return (
        <Card style={{ height: '100%' }}>
            <CardContent>
                <Typography variant={'h5'}>
                    Índice de Qualidade do Solo (IQS)
                </Typography>
                <Grid container>
                    <Grid item xs={6}>
                        <Typography>Carbono da Biomassa (mg de C/kg de solo): {iqs?.biomassCarbon?.value}</Typography>
                        <SoilClassBar indexClass={translateSoilClass(iqs?.biomassCarbon?.soilClass)} 
                            chipLabel={translateSoilClassLabel(iqs?.biomassCarbon?.soilClass)} />
                    </Grid>
                    <Grid item xs={6}>
                        <Typography>B-glicosidase (μg de p-nitrofenol/g de solo/h): {iqs?.betaGlucosidase?.value}</Typography>
                        <SoilClassBar indexClass={translateSoilClass(iqs?.betaGlucosidase?.soilClass)} 
                            chipLabel={translateSoilClassLabel(iqs?.betaGlucosidase?.soilClass)} />
                    </Grid>
                    <Grid item xs={6}>
                        <Typography>Fosfatase Ácida (μg de p-nitrofenol/g de solo/h): {iqs?.acidPhosphatase?.value}</Typography>
                        <SoilClassBar indexClass={translateSoilClass(iqs?.acidPhosphatase?.soilClass)}
                            chipLabel={translateSoilClassLabel(iqs?.acidPhosphatase?.soilClass)} />
                    </Grid>
                    <Grid item xs={6}>
                        <Typography>Arisulfatase (μg de p-nitrofenol/g de solo/h): {iqs?.airPhosphatase?.value}</Typography>
                        <SoilClassBar indexClass={translateSoilClass(iqs?.airPhosphatase?.soilClass)}
                            chipLabel={translateSoilClassLabel(iqs?.airPhosphatase?.soilClass)} />
                    </Grid>
                    <Grid item xs={6}>
                        <Typography>Matéria Organisca (%): {iqs?.organicMatter?.value}</Typography>
                        <SoilClassBar indexClass={translateSoilClass(iqs?.organicMatter?.soilClass)} 
                            chipLabel={translateSoilClassLabel(iqs?.organicMatter?.soilClass)} />
                    </Grid>
                    <Grid item xs={6}>
                        <Typography>IQS Antec: {iqs?.iqs?.value}</Typography>
                        <SoilClassBar indexClass={translateSoilClass(iqs?.iqs?.soilClass)} 
                            chipLabel={translateSoilClassLabel(iqs?.iqs?.soilClass)} />
                    </Grid>
                </Grid>

            </CardContent>
        </Card>
    )
}
