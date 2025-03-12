import * as React from 'react';
import {FORM_FIELD_TYPES} from "../../../components/form-builder/fields";
import {DEFAULT_BUTTON_SET} from "../../../components/form-builder/buttons";
import FormBuilderComponent from "../../../components/form-builder";
import validators from "../../../components/form-builder/validators";
import {useForm} from "react-hook-form";
import {useCallback, useState} from "react";
import ApiService from "../../../service";
import {format} from "date-fns";

export default function ChemicalAnalysisFormPage() {
    const [gridOptions, setGridOptions] = useState([{id: 0, name: 'Selecione uma propriedade primeiro'}]);

    const onChangeFarm = useCallback(async (watch, setValue) => {
        if(!watch('farm')) return;
        const response = await ApiService.get(`grid/by-farm?farmId=${watch('farm').id}`)
        if (response?.status !== 200 || !response?.data?.data) return;
        setGridOptions(response.data.data.map((grid) => ({value: grid.id, name: grid.identifier})));
    }, [])

    const onChange = (watch, setValue)=>{
        if(watch('farm'))
            onChangeFarm(watch, setValue);
    }

    const formMock = {
        id: 'chemical-analysis',
        name: 'chemical-analysis',
        action: 'save-home',
        fields: [
            {
                name: 'farm',
                label: 'Propriedade',
                type: FORM_FIELD_TYPES.AUTOCOMPLETE,
                path: 'farm',
                optionKey: 'name',
                pathGet: 'farm',
                onChange
            },
            {
                name: 'gridId',
                label: 'Grid',
                type: FORM_FIELD_TYPES.SELECT,
                options: gridOptions,
                path: 'grid',
                optionTitle: 'name',
                valueToSend: 'id',
            },
            {
                name: 'name',
                label: 'Nome do laboratório',
                type: FORM_FIELD_TYPES.TEXT,
            },
            {
                name: 'registerDate',
                label: 'Data de registro',
                type: FORM_FIELD_TYPES.DATE,
                defaultValue: format(new Date(), 'yyyy/MM/dd')
            },
            {
                name: 'analysisDate',
                label: 'Data análise',
                type: FORM_FIELD_TYPES.DATE,
                defaultValue: null
            },
            {
                name: 'reportNumber',
                label: "número de relatório do laboratório",
                validators: {
                    required: validators.required(),
                },
                type: FORM_FIELD_TYPES.TEXT
            },
            {
                name: 'sampleNumber',
                label: "número da amostra do laboratório",
                validators: {
                    required: validators.required(),
                },
                type: FORM_FIELD_TYPES.TEXT
            },

            // Liming
            {
                name: 'phWater',
                label: 'Ph em água',
                type: FORM_FIELD_TYPES.NUMBER
            },
            {
                name: 'smp',
                label: 'Índice SMP',
                type: FORM_FIELD_TYPES.NUMBER
            },
            {
                name: 'relationCmMg',
                label: 'Relação Ca/Mg',
                type: FORM_FIELD_TYPES.NUMBER
            },

            // Nitrogen
            {
                name: 'clay',
                label: 'Argila',
                type: FORM_FIELD_TYPES.NUMBER
            },
            {
                name: 'organicMatter',
                label: 'Matéria orgânica',
                type: FORM_FIELD_TYPES.NUMBER
            },

            // Phosphor
            {
                name: 'pMgL',
                label: 'P mg/l',
                type: FORM_FIELD_TYPES.NUMBER
            },

            // Potassium
            {
                name: 'kMgL',
                label: 'K mg/l',
                type: FORM_FIELD_TYPES.NUMBER
            },
            {
                name: 'ctcDm3',
                label: 'CTC',
                type: FORM_FIELD_TYPES.NUMBER
            },
        ],
        buttons: DEFAULT_BUTTON_SET,
        onChange: onChange
    }

    return <FormBuilderComponent
        form={formMock}
        title={'Análise Química'}
    />
}
