sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "sap/ui/core/ValueState",
    "sap/ui/model/json/JSONModel"
], function (Controller, MessageBox, ValueState, JSONModel) {
    "use strict";

    return Controller.extend("com.sap.zproject1.controller.View1", {

        onInit () {
                  
           var oData = {
            "name" : "peter",
            "enabled" : true

            };

            
            var oModel = new JSONModel( {
                svgLogo: "Image/sap-logo.svg"
            });
             oModel.setData(oData);
            this.getView().setModel(oModel);
        },

        OnButtonPress1: function () {
            MessageBox.show("Button 1 Pressed");
        },

        OnButtonPress2: function () {
            MessageBox.show("Button 2 Pressed");
        },

        // ✅ UPDATED BUTTON 3: SHOW IMAGE
        OnButtonPress3: function () {
            var oImage = this.getView().byId("logoImage");
            oImage.setVisible(true);
        },
           // ✅ UPDATED BUTTON 4: clear IMAGE
        OnButtonPress4: function () {
            var oImage = this.getView().byId("logoImage");
            oImage.setVisible(false);
        },

        onchange: function (oEvent) {

            var input = oEvent.getSource();

            if (input.getValue() < 10) {
                input.setValueState(sap.ui.core.ValueState.Error);
                input.setValueStateText("Value Must be Greater than 10");
            } else {
                input.setValueState(sap.ui.core.ValueState.None);
            }
        }

    });
});