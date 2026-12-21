/**
 * @file This belongs to the TypeScript Docstrings vscode extension. The TypeScript Docstrings provides JSDocs standard documentation for functions, variables, classes and etc.
 * @author Massi Faqiri <estevamsouzalaureth@gmail.com>
 * @copyright Massi Faqiri 2020
 * @license MIT
 */

// The module 'vscode' contains the VS Code extensibility API
const vscode = require('vscode');

/**
 * This function modularizes insertion of the relevant comments for each command type
 * @param {String} commandType - command type like, class, function, etc.
 */
function commandFunction(commandType) {
  // Variables to get the location of the cursor
  var editor = vscode.window.activeTextEditor;
  var selection = editor.selection;
  var selectionAnchor = selection.anchor;
  var line = selectionAnchor.line;
  var char = selectionAnchor.character;

  // // Handling first line error
  // if (line == 0) {
  //   vscode.window.showErrorMessage(
  //     'Please make sure your selection or cursor is not at the first line.'
  //   );
  //   return;
  // }

  // The desired position
  var desiredPos;
  if (line === 0) {
    desiredPos = new vscode.Position(0, char);
  } else {
    desiredPos = new vscode.Position(line - 1, char);
  }

  let commentStr;

  switch (commandType) {
    case 'class':
      commentStr = `/**
* Brief description of the class here
* @extends ParentClassNameHereIfAny
*/`;
      break;
    case 'function':
      commentStr = `/** 
* Brief description of the function here.
* @summary If the description is long, write your summary here. Otherwise, feel free to remove this.
* @param {ParamDataTypeHere} parameterNameHere - Brief description of the parameter here. Note: For other notations of data types, please refer to JSDocs: DataTypes command.
* @return {ReturnValueDataTypeHere} Brief description of the returning value here.
*/`;
      break;
    case 'async function':
      commentStr = `/**
* Brief description of the function here.
* @async 
* @function functionNameHere
* @param {ParamDataTypeHere} parameterNameHere - Brief description of the parameter here. Note: For other notations of data types, please refer to JSDocs: DataTypes command.
* @return {ReturnValueDataTypeHere} Brief description of the returning value here.
*/`;
    case 'author':
      commentStr = `/**
* @author FirstName LastName <optionalEmail@example.com>
*/`;
      break;
    case 'constant variable':
      commentStr = `/** @constant {constantDataTypeHere} */`;
      break;
    case 'header':
      commentStr = `/**
* @file Brief description of the file here
* @author FirstName LastName <optionalEmail@example.com>
* @copyright FirstName LastName Year
* @license LicenseHereIfApplicable
*/`;
      break;
    case 'deprecated notation':
      commentStr = `/**
* @deprecated brief or no comment here
*/`;
      break;
    case 'generator function':
      commentStr = `/**
* Brief description of the function here.
* @generator
* @function functionNameHere
* @yields {yieldDataType} Brief description of yielded items here.
*/`;
      break;
    case 'global variable':
      commentStr = `/** @global */`;
      break;
    case 'ReadOnly':
      commentStr = `/**
* Brief description here.
* @readonly
*/`;
      break;
    case 'this keyword':
      commentStr = `/** @this itsReferenceNameHere */`;
      break;
    case 'todo':
      commentStr = `/**
* @todo Brief description of the todo here.
*/`;
      break;
    case 'DataTypes':
      commentStr = `/**
* {DataTypeHere} - Note: used for usual data type declaration.
* {(OneDataType|AnotherDataType)} - Note: used for cases where data type could be either of the two.
* {DataType[]} - Note: used for an array of DataType instances.
* {?DataTypeHere} - Note: used for data types which could be the data type mentioned or null.
* {DataTypeHere} [parameterNameHere] - Note: used for optional parameters.
* {Object.<KeyDataType, ValueDataType>} - Note: used for an object with KeyDataType keys and ValueDataType values
*/`;
      break;
    case 'Object':
      commentStr = `/**
* Brief description of the object here.
* @property {DataTypeHere} KeyNameHere - Brief description of the key here.
* @property {DataTypeHere} [OptionalKeyHereIfAny] - Brief description of the optional key here, if applicable.
* @property {DataTypeHere} ParentKeyName.NameOfAnotherKeyInsideIt - Brief description of the key here. Use this for keys inside other keys.
*/`;
      break;
    case 'getter':
      commentStr = `/**
* Brief description of the getter here.
*
* @memberof ClassNameHere
* @instance
* @type {GetterDataTypeHere}
* @throws {ExceptionTypeHere} Brief description of the exception thrown here, if applicable.
*/`;
      break;
    case 'async static method':
      commentStr = `/**
* Brief description of the async static method here.
*
* @memberof ClassNameHere
* @static
* @async
* @method
* @param {ParamDataTypeHere} parameterNameHere - Brief description of the parameter here.
* @throws {ExceptionTypeHere} Brief description of the exception thrown here, if applicable.
* @return {Promise<ReturnValueDataTypeHere>} Brief description of the resolved value here.
*/`;
      break;
    case 'static method':
      commentStr = `/**
* Brief description of the static method here.
*
* @memberof ClassNameHere
* @static
* @method
* @param {ParamDataTypeHere} parameterNameHere - Brief description of the parameter here.
* @throws {ExceptionTypeHere} Brief description of the exception thrown here, if applicable.
* @return {ReturnValueDataTypeHere} Brief description of the returning value here.
*/`;
      break;
    case 'method':
      commentStr = `/**
* Brief description of the method here.
*
* @memberof ClassNameHere
* @instance
* @method
* @param {ParamDataTypeHere} parameterNameHere - Brief description of the parameter here.
* @throws {ExceptionTypeHere} Brief description of the exception thrown here, if applicable.
* @return {ReturnValueDataTypeHere} Brief description of the returning value here.
*/`;
      break;
    case 'setter':
      commentStr = `/**
* Brief description of the setter here.
*
* @memberof ClassNameHere
* @instance
* @type {SetterDataType
  * @param {SetterDataTypeHere} parameterNameHere - Brief description of the parameter here.
* @throws {ExceptionTypeHere} Brief description of the exception thrown here, if applicable.
*/`;
      break;
    case 'static getter':
      commentStr = `/**
* Brief description of the static getter here.
*
* @memberof ClassNameHere
* @static
* @type {GetterDataTypeHere}
* @throws {ExceptionTypeHere} Brief description of the exception thrown here, if applicable.
*/`;
      break;
    case 'static setter':
      commentStr = `/**
* Brief description of the static setter here.
*
* @memberof ClassNameHere
* @static
* @type {SetterDataTypeHere}
* @param {SetterDataTypeHere} parameterNameHere - Brief description of the parameter here.
* @throws {ExceptionTypeHere} Brief description of the exception thrown here, if applicable.
*/`;
      break;
    case 'event':
      commentStr = `/**
* Brief description of the event here.
*
* @event ClassNameHere#eventNameHere
* @type {EventDataDataTypeHere}
*/`;
      break;
    case 'constructor':
      commentStr = `/**
* Brief description of the constructor here.
*
* @constructor
* @param {ParamDataTypeHere} parameterNameHere - Brief description of the parameter here.
*/`;
      break;
    case 'callback':
      commentStr = `/**
* Brief description of the callback function here.
*
* @callback CallbackNameHere
* @param {ParamDataTypeHere} parameterNameHere - Brief description of the parameter here.
*/`;
      break;
    case 'typedef':
      commentStr = `/**
* Brief description of the custom type here.
*
* @typedef {Object} TypeNameHere
* @property {DataTypeHere} propertyNameHere - Brief description of the property here.
*/`;
      break;
    case 'namespace':
      commentStr = `/**
* Brief description of the namespace here.
*
* @namespace NamespaceNameHere
*/`;
      break;
    case 'mixin':
      commentStr = `/**
* Brief description of the mixin here.
*
* @mixin MixinNameHere
*/`;
      break;
    case 'throws':
      commentStr = `/**
* Description of what error this function throws
*
* @throws {ExceptionTypeHere} Brief description of the exception thrown here.
*/`;
      break;
    case 'example':
      commentStr = `/**
* Example usage of this function/class/etc.
*
* @example
* functionNameHere('example', 'usage');
*/`;
      break;
    case 'see':
      commentStr = `/**
* See also: OtherFunctionNameHere, ClassNameHere#methodNameHere, etc.
*
* @see FunctionOrClassNameHere
*/`;
      break;
    case 'description':
      commentStr = `/**
* Full description of this function/class/etc.
*
* @description
* Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed id ex non dolor aliquam pharetra. Nulla laoreet vestibulum bibendum. Donec varius eleifend mi, vel auctor urna tincidunt a. Fusce fringilla lacus at lorem tincidunt, nec pretium velit sagittis. In pharetra suscipit purus, vel fringilla tellus cursus in. Morbi euismod orci libero, vel ultrices est dignissim ac. In scelerisque ex sed bibendum luctus. Nunc id sagittis enim. Pellentesque sodales mi a dui rhoncus, sed tristique ipsum vulputate. Nulla facilisi. Ali
* quam erat, volutpat quis suscipit sit amet, bibendum vel massa. Maecenas imperdiet pharetra eros, ut venenatis quam bibendum id. Nunc tristique quis ex sed blandit. Nulla non sodales quam. Nullam ut luctus velit, vel suscipit elit. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Quisque dignissim iaculis est, ut vehicula quam dignissim ut. Morbi ut consequat justo. Aliquam bibendum orci vel enim ullamcorper eleifend. Aliquam blandit, leo sit amet feugiat pulvinar, libero ipsum posuere ante, quis viverra mi tortor vitae libero.
*/`;
      break;
    case 'param':
      commentStr = `/**
* @param {ParamDataTypeHere} parameterNameHere - Brief description of the parameter here.
*/`;
      break;
    case 'returns':
      commentStr = `/**
* @returns {ReturnValueDataTypeHere} Brief description of the returning value here.
*/`;
      break;
    case 'since':
      commentStr = `/**
* @since versionNumberHere Brief description of the changes made here.
*/`;
      break;
    case 'deprecated':
      commentStr = `/**
* @deprecated Brief description of the deprecation here.
*/`;
      break;
    case 'enumVariable':
      commentStr = `/**
* Brief description of the enum here.
*
* @enum {DataTypeHere}
* @readonly
* @property {PropertyDataTypeHere} PropertyNameHere - Brief description of the property here.
*/`;
      break;
    case 'interface':
      commentStr = `/**
* Brief description of the interface here.
*
* @interface
* @extends {ParentInterfaceNameHereIfAny}
*/`;
      break;
    case 'private':
      commentStr = `/**
* This function/class/etc. is not meant to be accessed externally.
* It is only intended for internal use.
*
* @private
*/`;
      break;
    case 'public':
      commentStr = `/**
* This function/class/etc. is meant to be accessed externally.
* It is part of the public API.
*
* @public
*/`;
      break;
    case 'package':
      commentStr = `/**
* Brief description of the package here.
*
* @package
*/`;
      break;
    case 'throws':
      commentStr = `/**
* Brief description of the exception thrown here.
*
* @throws {ExceptionTypeHere}
*/`;
      break;
    case 'todo':
      commentStr = `/**
* @todo Brief description of the task here.
*/`;
      break;
    case 'example':
      commentStr = `/**
* Example usage of this function/class/etc.
*
* @example
* functionNameHere('example', 'usage');
*/`;
      break;
    case 'inheritDoc':
      commentStr = `/**
* {@inheritDoc}
*/`;
      break;
    case 'template':
      commentStr = `/**
* Brief description of the template here.
*
* @template TemplateParamTypeHere
*/`;
      break;
    case 'variation':
      commentStr = `/**
* Brief description of the variation here.
*
* @variation VariationNameHere
*/`;
      break;
    case 'override':
      commentStr = `/**
* Brief description of what is being overridden here.
*
* @override
*/`;
      break;
    case 'inheritDoc':
      commentStr = `/**
* {@inheritDoc}
*/`;
      break;
    case 'tutorial':
      commentStr = `/**
* Brief description of the tutorial here.
*
* @tutorial linkToTheTutorialHere
*/`;
      break;
    case 'summary':
      commentStr = `/**
* Brief summary of this function/class/etc.
*
* @summary Brief summary of this function/class/etc.
*/`;
      break;
    case 'default':
      commentStr = `/**
* Brief description of the default value here.
*
* @default DefaultValueHere
*/`;
      break;
    case 'suppress':
      commentStr = `/**
* Suppresses a warning or other message.
*
* @suppress {warningName}
*/`;
      break;
    case 'experimental':
      commentStr = `/**
* Brief description of the experimental feature here.
*
* @experimental
*/`;
      break;
    case 'ignore':
      commentStr = `/**
* This function/class/etc. should be ignored by the compiler.
*
* @ignore
*/`;
      break;
    case 'license':
      commentStr = `/**
* @license LicenseHereIfApplicable Brief description of the license terms here.
*/`;
      break;
    case 'Version':
      commentStr = `/** @version versionNumberHere */`;
      break;
    case 'Link':
      commentStr = `/** Your note here, if you want: {@link https://www.yourLink.com} */`;
      break;
  }

  // Insert the docstring in the desired position.
  editor.edit(editBuilder => {
    editBuilder.insert(desiredPos, commentStr);
  });
}

/**
 * This method is called when the extension is activated, i.e. when the command is executed
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
  // These commands have been defined in the package.json file

  // This is for JSDocs: Class command.
  let extClass = vscode.commands.registerCommand('extension.class', () =>
    commandFunction('class')
  );

  // This is for JSDocs: Function command.
  let extFunction = vscode.commands.registerCommand('extension.function', () =>
    commandFunction('function')
  );

  // This is for JSDocs: Author command.
  let extAuthor = vscode.commands.registerCommand('extension.author', () =>
    commandFunction('author')
  );

  // This is for JSDocs: Constant Variable command.
  let extConstant = vscode.commands.registerCommand(
    'extension.constantVariable',
    () => commandFunction('constant variable')
  );

  // This is for JSDocs: Header command.
  let extHeader = vscode.commands.registerCommand('extension.header', () =>
    commandFunction('header')
  );

  // This is for JSDocs: Deprecated Notation command.
  let extDeprecated = vscode.commands.registerCommand(
    'extension.deprecated',
    () => commandFunction('deprecated notation')
  );

  // This is for JSDocs: Generator Function command.
  let extGenerator = vscode.commands.registerCommand(
    'extension.generator',
    () => commandFunction('generator function')
  );

  // This is for JSDocs: Global Variable command.
  let extGlobal = vscode.commands.registerCommand(
    'extension.globalVariable',
    () => commandFunction('global variable')
  );

  // This is for JSDocs: ReadOnly command.
  let extReadOnly = vscode.commands.registerCommand('extension.readOnly', () =>
    commandFunction('ReadOnly')
  );

  // This is for JSDocs: this Keyword command.
  let extThisKeyword = vscode.commands.registerCommand(
    'extension.thisKeyword',
    () => commandFunction('this keyword')
  );

  // This is for JSDocs: Todo command.
  let extToDo = vscode.commands.registerCommand('extension.toDo', () =>
    commandFunction('todo')
  );

  // This is for JSDocs: Constant Variable command.
  let extDataTypes = vscode.commands.registerCommand(
    'extension.dataTypes',
    () => commandFunction('DataTypes')
  );

  // This is for JSDocs: Constant Variable command.
  let extObject = vscode.commands.registerCommand('extension.object', () =>
    commandFunction('Object')
  );

  // This is for JSDocs: Version command.
  let extVersion = vscode.commands.registerCommand('extension.version', () =>
    commandFunction('Version')
  );

  // This is for JSDocs: Link command.
  let extLink = vscode.commands.registerCommand('extension.link', () =>
    commandFunction('Link')
  );
  let experimental = vscode.commands.registerCommand('extension.experimental', () =>
    commandFunction('experimental')
  );
  let suppress = vscode.commands.registerCommand('extension.suppress', () =>
    commandFunction('suppress')
  );
  let defaultVal = vscode.commands.registerCommand('extension.defaultVal', () =>
    commandFunction('default')
  );
  let summary = vscode.commands.registerCommand('extension.summary', () =>
    commandFunction('summary')
  );
  let tutorial = vscode.commands.registerCommand('extension.tutorial', () =>
    commandFunction('tutorial')
  );
  let inheritDoc = vscode.commands.registerCommand('extension.inheritDoc', () =>
    commandFunction('inheritDoc')
  );
  let override = vscode.commands.registerCommand('extension.override', () =>
    commandFunction('override')
  );
  let variation = vscode.commands.registerCommand('extension.variation', () =>
    commandFunction('variation')
  );
  let template = vscode.commands.registerCommand('extension.template', () =>
    commandFunction('template')
  );
  let example = vscode.commands.registerCommand('extension.example', () =>
    commandFunction('example')
  );
  let throws = vscode.commands.registerCommand('extension.throws', () =>
    commandFunction('throws')
  );
  let package = vscode.commands.registerCommand('extension.package', () =>
    commandFunction('package')
  );
  let public = vscode.commands.registerCommand('extension.public', () =>
    commandFunction('public')
  );
  let private = vscode.commands.registerCommand('extension.private', () =>
    commandFunction('private')
  );
  let interface = vscode.commands.registerCommand('extension.interface', () =>
    commandFunction('interface')
  );
  let enumVariable = vscode.commands.registerCommand('extension.enumVariable', () =>
    commandFunction('enumVariable')
  );
  let mixin = vscode.commands.registerCommand('extension.mixin', () =>
    commandFunction('mixin')
  );
  let namespace = vscode.commands.registerCommand('extension.namespace', () =>
    commandFunction('namespace')
  );
  let typedef = vscode.commands.registerCommand('extension.typedef', () =>
    commandFunction('typedef')
  );
  let callback = vscode.commands.registerCommand('extension.callback', () =>
    commandFunction('callback')
  );
  let constructor = vscode.commands.registerCommand('extension.constructor', () =>
    commandFunction('constructor')
  );
  let event = vscode.commands.registerCommand('extension.event', () =>
    commandFunction('event')
  );
  let staticSetter = vscode.commands.registerCommand('extension.staticSetter', () =>
    commandFunction('static setter')
  );
  let staticGetter = vscode.commands.registerCommand('extension.staticGetter', () =>
    commandFunction('static getter')
  );
  let setter = vscode.commands.registerCommand('extension.setter', () =>
    commandFunction('setter')
  );
  let method = vscode.commands.registerCommand('extension.method', () =>
    commandFunction('method')
  );
  let staticMethod = vscode.commands.registerCommand('extension.staticMethod', () =>
    commandFunction('static method')
  );
  let asyncStaticMethod = vscode.commands.registerCommand('extension.asyncStaticMethod', () =>
    commandFunction('async static method')
  );
  let getter = vscode.commands.registerCommand('extension.getter', () =>
    commandFunction('getter')
  );

  context.subscriptions.push(extClass);
  context.subscriptions.push(extFunction);
  context.subscriptions.push(extAuthor);
  context.subscriptions.push(extConstant);
  context.subscriptions.push(extHeader);
  context.subscriptions.push(extDeprecated);
  context.subscriptions.push(extGenerator);
  context.subscriptions.push(extGlobal);
  context.subscriptions.push(extReadOnly);
  context.subscriptions.push(extThisKeyword);
  context.subscriptions.push(extToDo);
  context.subscriptions.push(extDataTypes);
  context.subscriptions.push(extObject);
  context.subscriptions.push(extVersion);
  context.subscriptions.push(extLink);
  context.subscriptions.push(experimental);
  context.subscriptions.push(suppress);
  context.subscriptions.push(defaultVal);
  context.subscriptions.push(summary);
  context.subscriptions.push(tutorial);
  context.subscriptions.push(inheritDoc);
  context.subscriptions.push(override);
  context.subscriptions.push(variation);
  context.subscriptions.push(template);
  context.subscriptions.push(example);
  context.subscriptions.push(throws);
  context.subscriptions.push(package);
  context.subscriptions.push(public);
  context.subscriptions.push(private);
  context.subscriptions.push(interface);
  context.subscriptions.push(enumVariable);
  context.subscriptions.push(mixin);
  context.subscriptions.push(namespace);
  context.subscriptions.push(typedef);
  context.subscriptions.push(callback);
  context.subscriptions.push(constructor);
  context.subscriptions.push(event);
  context.subscriptions.push(staticSetter);
  context.subscriptions.push(staticGetter);
  context.subscriptions.push(setter);
  context.subscriptions.push(method);
  context.subscriptions.push(asyncStaticMethod);
  context.subscriptions.push(staticMethod);
}
// @ts-ignore
exports.activate = activate;

module.exports = {
  // @ts-ignore
  activate,
};
