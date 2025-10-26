/**
 * @format
 */
import './patch-flatlist'; // Must be first!
import { decode } from 'base-64';
global.atob = decode;

import {AppRegistry} from 'react-native';
import App from './App';
import {name as appName} from './app.json';

AppRegistry.registerComponent(appName, () => App);
