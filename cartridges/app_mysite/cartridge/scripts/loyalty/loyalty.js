
var LocalServiceRegistry = require('dw/svc/LocalServiceRegistry');


var loyaltyService = LocalServiceRegistry.createService('loyalty.external.api', {
    createRequest: function (svc, customerNo) {
        svc.setRequestMethod('GET');
        svc.addHeader('Accept', 'application/json');
        svc.addParam('customerNo', customerNo);
        return null;
    },
    parseResponse: function (svc, client) {
        return JSON.parse(client.text);
    },
    filterLogMessage: function (msg) {
        return msg;
    }
});

module.exports.getLoyaltyPoints = function (customer) {
    var fallbackPoints = 0;

    var profile = customer && customer.profile;
    if (!profile) {
        return fallbackPoints;
    }

    var result = loyaltyService.call(profile.customerNo);
    if (result.ok && result.object && result.object.points != null) {
        return result.object.points;
    }

    return fallbackPoints;
};
