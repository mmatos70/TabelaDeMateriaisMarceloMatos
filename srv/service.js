const cds = require('@sap/cds')

module.exports = cds.service.impl(async function () {

    this.on('filtroMateriais', async (req) => {         
        const { Cadastro } = this.entities;
        const { quantidade } = req.data;

        // validação básica
        if (!quantidade || isNaN(quantidade)) {
            return req.error(400, 'Informe um número válido para quantidade');
        }
        // SELECT com limit
        const result = await SELECT.from(Cadastro).limit(quantidade)
        return result;
    });

})