"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.pessoa = void 0;
var pessoa = /** @class */ (function () {
    function pessoa(name, age) {
        this.name = name;
        this.age = age;
    }
    /**
     * Getter $name
     * @return {string}
     */
    pessoa.prototype.getname = function () {
        return this.name;
    };
    /**
     * Getter $age
     * @return {number}
     */
    pessoa.prototype.getage = function () {
        return this.age;
    };
    /**
     * Setter $name
     * @param {string} value
     */
    pessoa.prototype.setname = function (value) {
        this.name = value;
    };
    /**
     * Setter $age
     * @param {number} value
     */
    pessoa.prototype.setage = function (value) {
        this.age = value;
    };
    return pessoa;
}());
exports.pessoa = pessoa;
