/*

    locale.js

    spoken language translation for SNAP!

    written by Jens Mönig

    Copyright (C) 2026 by Jens Mönig

    This file is part of Snap!.

    Snap! is free software: you can redistribute it and/or modify
    it under the terms of the GNU Affero General Public License as
    published by the Free Software Foundation, either version 3 of
    the License, or (at your option) any later version.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU Affero General Public License for more details.

    You should have received a copy of the GNU Affero General Public License
    along with this program.  If not, see <http://www.gnu.org/licenses/>.


    Attention Translators!
    ----------------------
    Please refer to the documentation in the file

        lang-de.js

    or to the section titled

        Translating Snap!

    in the file

        Contributing.md

    (same contents) if you would like to contribute.

*/

// Global settings /////////////////////////////////////////////////////

/*global modules, contains, SpriteMorph, isNil*/

/*jshint esversion: 6*/

// Global stuff

modules.locale = '2026-November-26';

var Localizer;
var SnapTranslator = new Localizer();

function localize(string) {
    return SnapTranslator.translate(string);
}

// wrapping a string inside an Array supports lazy translation

function display(data) {
    if (isNil(data)) {
        return '';
    }
    if (data instanceof Array && !isNil(data[0])) {
        return '«' + localize(data[0].toString()) + '»';
    }
    if (data.toString) {
        return data.toString();
    }
    return '';
}

function option(data) {
    return data instanceof Array ? data[0] : data;
}

// Localizer /////////////////////////////////////////////////////////////

function Localizer(language, dict) {
    this.language = language || 'en';
    this.dict = dict || {};
}

Localizer.prototype.translate = function (string) {
    var phrase = this.contextualize(string);
    return Object.prototype.hasOwnProperty.call(
        this.dict[this.language],
        phrase
    ) ? this.dict[this.language][phrase] || phrase : phrase;
};

Localizer.prototype.languages = function () {
    var property, arr = [];
    for (property in this.dict) {
        if (Object.prototype.hasOwnProperty.call(this.dict, property)) {
            arr.push(property);
        }
    }
    return arr.sort();
};

Localizer.prototype.languageName = function (lang) {
    return this.dict[lang].language_name || lang;
};

Localizer.prototype.credits = function () {
    var txt = '';
    this.languages().forEach(lang => {
        txt = txt + '\n' +
            this.languageName(lang) +
            ' (' + lang + ') - ' +
            this.dict[lang].language_translator +
            ' - ' + this.dict[lang].last_changed;
    });
    return txt;
};

Localizer.prototype.unload = function () {
    var dict,
        keep = ['language_name', 'language_translator', 'last_changed'];
    this.languages().forEach(lang => {
        var key;
        if (lang !== 'en') {
            dict = this.dict[lang];
            for (key in dict) {
                if (Object.prototype.hasOwnProperty.call(dict, key) &&
                    !contains(keep, key)
                ) {
                    delete dict[key];
                }
            }
        }
    });
};

Localizer.prototype.contextualize = function (string) {
    switch (string) {
    case 'Error':
        return 'Hmm...';
    case 'brightness':
        return SpriteMorph.prototype.penColorModel === 'hsl' ?
            'lightness' : string;
    case 'h-s-b-t':
        return SpriteMorph.prototype.penColorModel === 'hsl' ?
            'HSLT' : 'HSBT';
    case 'r-g-b-a':
        return 'RGBA';
    case 'r-g-b(-a)':
        return 'RGB(A)';
    default:
        return string;
    }
};

// SnapTranslator initialization

SnapTranslator.dict.en = {
    // meta information
    'language_name':
        'English',
    'language_translator':
        'Jens M\u00F6nig',
    'translator_e-mail':
        'jens@moenig.org',
    'last_changed':
        '2023-02-15',

    // symbols in dropdowns
    '__shout__go__':
        'green flag clicked',

    // rewordings in English avoiding having to adjust all other translations
    // -- currently none --

    // long strings look-up only
    'file menu import hint':
        'load an exported project file\nor block library, a costume\n' +
            'or a sound',
    'settings menu prefer empty slots hint':
        'check to focus on empty slots\nwhen dragging & ' +
            'dropping reporters',
    'costumes tab help':
        'import a picture from another web page or from\n' +
            'a file on your computer by dropping it here\n',
    'block deletion dialog text':
        'Are you sure you want to delete this\n' +
            'custom block and all its instances?',
    'download to disk text':
        'This item could not be opened in a new tab.\n' +
        'It has been saved to your browser\'s downloads folder.',
    'unable to export text':
        'This item could not be exported from EzyBlocks Plus.\n' +
        'It\'s likely that your project may contain a lot of media ' +
        '(sounds and images) or that you are using an older browser.' +
        'Please try using a recent version of Chrome, Firefox, or Safari.'
};


SnapTranslator.dict['es-latam'] = {
    'language_name':
        'Espa\u00F1ol (Latinoam\u00E9rica)',
    'language_translator':
        'EzyCode',
    'translator_e-mail':
        'contact@ezycode.tech',
    'last_changed':
        '2026-12-22'
};

SnapTranslator.dict.nl = {
    'language_name':
        'Nederlands',
    'language_translator':
        'Joek van Montfort, Sjoerd Dirk Meijer, Frank Sierens, Jan-Gerard van der Toorn, Jule Rapp, Nykki Rusticus',
    'translator_e-mail':
        'joek@xota.nl, sjoerddirk@fromScratchEd.nl, frank.sierens@telenet.be, jg.2019@xs4all.nl, zonykki@gmail.com',
    'last_changed':
        '2024-04-15'
};
