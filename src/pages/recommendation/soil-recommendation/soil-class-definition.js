import React from 'react';
import {Card, CardContent, Grid, Typography} from "@material-ui/core";
import {makeStyles} from "@material-ui/core/styles";

const useStyles = makeStyles((theme) => ({
    graphImage: {
        width: 300,
        height: 250,
    },
}));

export default function SoilClassDefinition({data}) {
    const classes = useStyles();
    const soilTexture = data?.soilTexture || {};
    
    // Mapeamento das classes texturais em português para os nomes das imagens em inglês
    const textureImageMapping = {
        'Areia': 'SAND',
        'Areia Franca': 'LOAMY_SAND', 
        'Franco Arenoso': 'SANDY_LOAM',
        'Franco Argiloso Arenoso': 'SANDY_CLAY_LOAM',
        'Argilo Arenoso': 'SANDY_CLAY',
        'Franco': 'LOAM',
        'Franco Argiloso': 'CLAY_LOAM',
        'Argila': 'CLAY',
        'Muito Argiloso': 'STRONG_CLAY',
        'Argilo Siltoso': 'SILTY_CLAY',
        'Franco Argilo Siltoso': 'SILTY_CLAY_LOAM',
        'Franco Siltoso': 'SILTY_LOAM',
        'Silte': 'SILT'
    };
    
    const getImageName = (textureClass) => {
        return textureImageMapping[textureClass] || 'NONE';
    };

    return (
        <Card style={{height: '100%'}}>
            <CardContent>
                <Typography variant={'h5'}>
                    Classe Textural do Solo
                </Typography>
                <Grid container>
                    <Grid item xs={12}>
                        <Grid item xs={6}>
                            <Typography>Argila: {soilTexture?.clay}%</Typography>
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <Typography>Silte: {soilTexture?.silt}%</Typography>
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <Typography>Areia: {soilTexture?.sand}%</Typography>
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <Typography>Nome Geral: {soilTexture?.generalName}</Typography>
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <Typography>Textura: {soilTexture?.textureClass}</Typography>
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <Typography>Classe Textural: {soilTexture?.textureClass}</Typography>
                        </Grid>
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <img className={classes.graphImage} src={`/images/TEXTURE_TRIANGLE_${getImageName(soilTexture?.textureClass)}.png`} alt={soilTexture?.textureClass} />
                    </Grid>
                </Grid>
            </CardContent>
        </Card>
    )
}
