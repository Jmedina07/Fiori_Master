
sap.ui.define([
    "sap/ui/core/UIComponent",
    "com/logaligroup/practica01/model/Models",
    "sap/ui/model/resource/ResourceModel",
  //  "com/logaligroup/practica01/controller/HelloDialog",
    "./controller/HelloDialog"

],
    /**
     * @param {typeof "sap.ui.core.UIComponent"} UIComponent
     * @param {typeof "sap.ui.model.resource.ResourceModel"} ResourceModel
     */

    function (UIComponent, Models, ResourceModel, HelloDialog) {

        return UIComponent.extend("com.logaligroup.practica01.Component", {

            metadata: {
                manifest : "json"
                // "rootView": {
                //     "viewName": "com.logaligroup.practica01.view.App",
                //     "type": "XML",
                //     "async": true,
                //     "id": "app"
                // }

            },

            init: function () {

                // call the init function of the parent
                UIComponent.prototype.init.apply(this, arguments);

                // Set data model on the view
                this.setModel(Models.createRecipient());

                // set i18n model on the view

                var i18nModel = new ResourceModel({ bundleName: "com.logaligroup.practica01.i18n.i18n" });
                this.setModel(i18nModel, "i18n");

                this._helloDialog = new HelloDialog(this.getRootControl());

            },
            exit: function(){
                this._helloDialog.destroy();
                delete this._helloDialog;
            },
            openHelloDialog: function(){
                this._helloDialog.open();
            }

        });

    });

