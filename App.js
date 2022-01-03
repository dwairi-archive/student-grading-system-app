import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { applyMiddleware, combineReducers, createStore } from 'redux';
import AppStackNavigator from './navigation/AppStackNavigator';
import ReduxThunk from 'redux-thunk';
import { Provider } from 'react-redux';
import UserReducer from './store/reducers/UserReducer';
import AuthReducer from './store/reducers/AuthReducer';

export default function App() {

  const rootReducer = combineReducers({
    user: UserReducer,
    auth: AuthReducer
  });

  const store = createStore(rootReducer, applyMiddleware(ReduxThunk));

  return (
    <Provider store={store}>
      <NavigationContainer theme={DefaultTheme}>
        <StatusBar style='auto'/>
        <SafeAreaView style={{ flex: 1 }}>
          <AppStackNavigator />
        </SafeAreaView>
      </NavigationContainer>
    </Provider>
  );
}

