import * as React from 'react';
import {FORM_FIELD_TYPES} from "../../../components/form-builder/fields";
import {DEFAULT_BUTTON_SET} from "../../../components/form-builder/buttons";
import FormBuilderComponent from "../../../components/form-builder";
import validators from "../../../components/form-builder/validators";
import {
    AreaCondition,
    CurrentCulture,
    ManagementSystem,
    PredecessorCulture
} from "./options";

export default function PlotFormPage() {
    const formMock = {
        id: 'plot',
        name: 'plot',
        action: 'save-home',
        fields: [
            {
                name: 'agriculturalYear',
                label: 'Ano Agrícola',
                type: FORM_FIELD_TYPES.AUTOCOMPLETE,
                path: 'agricultural-year/by-user',
                pathGet: 'agricultural-year',
                optionKey: 'platationType',
                valueToSend: 'id'
            },
            {
                name: 'farmId',
                label: 'Propriedade',
                type: FORM_FIELD_TYPES.AUTOCOMPLETE,
                path: 'farm',
                pathGet: 'farm',
                optionKey: 'name',
                valueToSend: 'id',
                defaultValue: 1 
            },
            {
                name: 'identifier',
                label: 'Identificador',
                validators: {
                    required: validators.required(),
                },
                type: FORM_FIELD_TYPES.TEXT
            },
            {
                name: 'areaHectare',
                label: 'Área(ha)',
                type: FORM_FIELD_TYPES.NUMBER
            },
            {
                name: 'plantDensityHectare',
                label: 'Densidade de plantas(ha)',
                type: FORM_FIELD_TYPES.NUMBER
            },
            {
                name: 'yieldExpect',
                label: 'Expectativa de rendimento(kg/ha)',
                type: FORM_FIELD_TYPES.NUMBER
            },
            {
                name: 'yieldActual',
                label: 'Rendimento(kg/ha)',
                type: FORM_FIELD_TYPES.NUMBER
            },
            {
                name: 'prntApplied',
                label: 'Granularidade PRNT (%)',
                type: FORM_FIELD_TYPES.NUMBER,
                validators: {
                    min: validators.min(0),
                    max: validators.max(100),
                }
            },
            {
                name: 'numberOfPlanting',
                label: 'Plantio',
                type: FORM_FIELD_TYPES.NUMBER,
                defaultValue: 1
            },
            {
                name: 'previousCulture',
                label: 'Cultura Antecessora',
                type: FORM_FIELD_TYPES.SELECT,
                options: PredecessorCulture,
                defaultValue: PredecessorCulture[0].value,
                valueToSend: 'value'
            },
            {
                name: 'currentCulture',
                label: 'Cultura',
                type: FORM_FIELD_TYPES.SELECT,
                options: CurrentCulture,
                defaultValue: CurrentCulture[0].value,
                valueToSend: 'value'
            },
            {
                name: 'managementSystem',
                label: 'Sistema de manejo',
                type: FORM_FIELD_TYPES.SELECT,
                options: ManagementSystem,
                defaultValue: ManagementSystem[0].value,
                valueToSend: 'value'
            },
            {
                name: 'areaCondition',
                label: 'Condição da área',
                type: FORM_FIELD_TYPES.SELECT,
                options: AreaCondition,
                defaultValue: AreaCondition[0].value,
                valueToSend: 'value'
            },
        ],
        buttons: DEFAULT_BUTTON_SET
    }

    return <FormBuilderComponent form={formMock} title={'Cadastro de Talhões'}/>
}
