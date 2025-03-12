import * as React from 'react';
import {format} from "date-fns";
import {FORM_FIELD_TYPES} from "../../../components/form-builder/fields";
import {DEFAULT_BUTTON_SET} from "../../../components/form-builder/buttons";
import FormBuilderComponent from "../../../components/form-builder";
import validators from "../../../components/form-builder/validators";
import {useCallback, useState} from "react";
import ApiService from "../../../service";

export default function BiologicalLabReportFormPage() {
    const [gridOptions, setGridOptions] = useState([{id: 0, name: 'Selecione uma grade'}]);

    const onChangeFarm = useCallback(async (watch, setValue) => {
        const response = await ApiService.get('grid/by-farm?farmId=' + watch('farm').id)
        if (response?.status !== 200 || !response?.data?.data) return;
        setGridOptions(response.data.data.map((grid) => ({value: grid.id, name: grid.identifier})));
    }, [])

    const onChange = (watch, setValue)=>{
        if(watch('farm'))
            onChangeFarm(watch, setValue);
    }

    const formMock = {
        id: 'form',
        name: 'form',
        action: 'save-home',
        fields: [
            {
                name: 'farm',
                label: 'Propriedade',
                type: FORM_FIELD_TYPES.AUTOCOMPLETE,
                path: 'farm',
                optionKey: 'name',
                onChange
            },
            {
                name: 'gridId',
                label: 'Grid',
                type: FORM_FIELD_TYPES.SELECT,
                options: gridOptions,
                path: 'grid',
                optionTitle: 'name',
                valueToSend: 'id'
            },
            {
                name: 'analysisDate',
                label: "Data análise",
                type: FORM_FIELD_TYPES.DATE,
                validators: {
                    required: validators.required(),
                },
                defaultValue: null
            },
            {
                name: 'registerDate',
                label: "Data de registo",
                type: FORM_FIELD_TYPES.DATE,
                validators: {
                    required: validators.required(),
                },
                defaultValue: format(new Date(), 'yyyy/MM/dd')
            },
            {
                name: 'name',
                label: "Nome Laboratório",
                type: FORM_FIELD_TYPES.TEXT,
                validators: {
                    required: validators.required(),
                },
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
            {
                name: 'cbm',
                label: "CBM",
                type: FORM_FIELD_TYPES.NUMBER,
                validators: {
                    required: validators.required(),
                },
            },
            {
                name: 'betaGlucosidase',
                label: "Beta Glucosidase",
                type: FORM_FIELD_TYPES.NUMBER,
                validators: {
                    required: validators.required(),
                },
            },
            {
                name: 'airPhosphatase',
                label: "Arifosfatase",
                type: FORM_FIELD_TYPES.NUMBER,
                validators: {
                    required: validators.required(),
                },
            },
            {
                name: 'acidPhosphatase',
                label: "Fosfatase Ácida",
                type: FORM_FIELD_TYPES.NUMBER,
                validators: {
                    required: validators.required(),
                },
            },
            {
                name: 'organicMatter',
                label: "Matéria Orgânica",
                type: FORM_FIELD_TYPES.NUMBER,
                validators: {
                    required: validators.required(),
                },
            },
        ],
        buttons: DEFAULT_BUTTON_SET
    }

    return <FormBuilderComponent form={formMock} title={'Cadastro de Análise Biológica'}/>
}
