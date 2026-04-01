sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel",
  "sap/m/MessageToast"
], (Controller, JSONModel, MessageToast) => {
  "use strict";

  return Controller.extend("listademateriais.controller.View1", {
    onInit() {

    },

    onFiltro1: async function () {

      const oView = this.getView();
      const oModel = oView.getModel();

      const sQtd = oView.byId("inputQtd").getValue();
      const iQtd = parseInt(sQtd);

      if (!iQtd || iQtd <= 0) {
        MessageToast.show("Informe uma quantidade válida!");
        return;
      }

      try {

        const oBinding = oModel.bindContext("/filtroMateriais(...)");
        oBinding.setParameter("quantidade", iQtd);

        await oBinding.execute();

        const oData = oBinding.getBoundContext().getObject();

        // ✅ ajuste aqui
        const oJSONModel = new JSONModel({
          Materiais: oData.value || oData
        });

        oView.setModel(oJSONModel, "materiais");

        // bind da tabela
        oView.byId("tabelaMateriais").bindItems({
          path: "materiais>/Materiais",
          template: oView.byId("tabelaMateriais").getBindingInfo("items").template
        });

      } catch (error) {
        MessageToast.show("Erro ao buscar dados");
        console.error(error);
      }

    },

    onFiltro: async function () {

      const oView = this.getView();
      const oModel = oView.getModel(); // OData V4

      const sQtd = oView.byId("inputQtd").getValue();

      if (!sQtd || sQtd <= 0) {
        MessageToast.show("Informe uma quantidade válida!");
        return;
      }

      try {

        // chamada da function
        const oContext = oModel.bindContext(
          `/filtroMateriais(quantidade=${sQtd})`
        );

        const oResult = await oContext.requestObject();


        const oJsonModel = new sap.ui.model.json.JSONModel(oResult.value);

        const oTable = oView.byId("tabelaMateriais");
        oTable.setModel(oJsonModel);

        // 👉 TEMPLATE OBRIGATÓRIO
        oTable.bindItems({
          path: "/",
          template: new sap.m.ColumnListItem({
            cells: [
              new sap.m.Text({ text: "{ID}" }),
              new sap.m.Text({ text: "{NumMat}" }),
              new sap.m.Text({ text: "{Nome}" }),
              new sap.m.Text({ text: "{Descr}" })              
            ]
          })
        });

      } catch (error) {
        console.error(error);
        sap.m.MessageToast.show("Erro ao buscar dados");
      }
    }
  });

});