sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "../model/InvoicesFormatter",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
],
    /**
     * @param {typeof sap.ui.core.mvc.Controller} Controller
     * @param {typeof sap.ui.model.json.JSONModel} JSONModel
     * @param {typeof sap.ui.model.Filter} Filter 
     * @param {typeof sap.ui.model.FilterOperator} FilterOperator  
     */

    function (Controller, JSONModel, InvoicesFormatter, Filter, FilterOperator) {
        "use strict";

        return Controller.extend("com.logaligroup.practica01.controller.InvoicesList", {

            formatter: InvoicesFormatter,

            onInit: function () {
                var oViewModel = new JSONModel({
                    usd: "USD",
                    eur: "EUR"
                });
                this.getView().setModel(oViewModel, "currency");
            },

            onFilterInvoices: function (oEvent) {

                const aFilter = [];

                const sQuery = oEvent.getParameter("query");

                if (sQuery) {
                    aFilter.push(
                        new Filter({
                            filters: [
                                new Filter("ProductName", FilterOperator.Contains, sQuery),
                                new Filter("ShipperName", FilterOperator.Contains, sQuery)
                            ],
                            and: false
                        })
                    );
                }
                const oList = this.byId("idInvoiceList");
                const oBinding = oList.getBinding("items");
                oBinding.filter(aFilter);



            }

        });

    }

);