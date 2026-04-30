// Kannada localization overrides.
// Style rule: English-first Kannada mix.
// Keep lesson titles/headings and most tech nouns in English.
// Use Kannada only as simple connector/explanation language.
// Example: "Dart basics ಇಂದ app publish ಮಾಡುವವರೆಗೆ practical examples ಜೊತೆ ಕಲಿಯೋಣ."
// Do not write fully translated textbook Kannada.
// Avoid heavy textbook Kannada. Keep sentences short, friendly, and beginner-safe.
// Keep code snippets, package names, API names, and Claude Code prompts in English.
// Translate the teaching/navigation copy around them so learners can study in Kannada.

export const moduleCopyKn = {
  m0: {
    title: 'ಡಾರ್ಟ್ ಬೂಟ್‌ಕ್ಯಾಂಪ್',
    description:
      'Dart basics ಇಲ್ಲಿಂದ ಶುರು: install, syntax, types, null-safety, OOP, generics, async basics ಮತ್ತು packages.',
  },
  m1: {
    title: 'Flutter ಮೂಲಭೂತಗಳು',
    description:
      'Widgets, layouts, MaterialApp, Scaffold, navigation, state, gestures ಮತ್ತು themes ಅನ್ನು simple examples ಜೊತೆ ಕಲಿಯೋಣ.',
  },
  m2: {
    title: 'UI ಮತ್ತು Layouts Deep Dive',
    description:
      'Row, Column, Stack, Slivers, ListView, GridView, animations ಎಲ್ಲವನ್ನೂ practical ಆಗಿ ಅರ್ಥ ಮಾಡಿಕೊಳ್ಳೋಣ.',
  },
  m3: {
    title: 'State Management',
    description:
      'setState, Provider, Riverpod, Bloc, GetX ಯಾವಾಗ ಬಳಸಬೇಕು ಅಂತ real-life examples ಜೊತೆ easy ಆಗಿ ಕಲಿಯೋಣ.',
  },
  m4: {
    title: 'Data, Networking ಮತ್ತು Storage',
    description:
      'HTTP, Dio, REST, JSON, local storage ಮತ್ತು Firebase ಬಳಸಿ app data ಹೇಗೆ ಬರುತ್ತದೆ, ಹೇಗೆ save ಆಗುತ್ತದೆ ಅಂತ ಕಲಿಯೋಣ.',
  },
  m5: {
    title: 'Platform, Native ಮತ್ತು Advanced',
    description:
      'Camera, location, permissions, native features, isolates ಮತ್ತು notifications ಅನ್ನು Flutter app ಗೆ ಹೇಗೆ connect ಮಾಡುವುದು.',
  },
  m6: {
    title: 'Testing, Build ಮತ್ತು Deploy',
    description:
      'Tests ಬರೆಯುವುದು, build ಮಾಡುವುದು, signing ಮಾಡುವುದು, Play Store/App Store ಗೆ ready ಮಾಡುವುದು.',
  },
}

export const sectionTitleKn = {
  'Setting Up Dart': 'Dart ಸೆಟ್‌ಅಪ್',
  'Variables, Types and Null Safety': 'Variables, Types ಮತ್ತು Null Safety',
  'Control Flow and Collections': 'Control Flow ಮತ್ತು Collections',
  Functions: 'Functions',
  'Object-Oriented Dart': 'Object-Oriented Dart',
  'Async and Packages': 'Async ಮತ್ತು Packages',
  'Dart 3 & Modern Essentials': 'Dart 3 ಮತ್ತು Modern Essentials',

  'Flutter Setup & Project Anatomy': 'Flutter ಸೆಟ್‌ಅಪ್ ಮತ್ತು Project ರಚನೆ',
  'Widget Fundamentals': 'Widget ಮೂಲಭೂತಗಳು',
  'Scaffold and the Material Surface': 'Scaffold ಮತ್ತು Material Surface',
  'Core Layout Widgets': 'Core Layout Widgets',
  'Text, Images, and Inputs': 'Text, Images ಮತ್ತು Inputs',
  'Navigation and Routes': 'Navigation ಮತ್ತು Routes',
  'Theming and Polish': 'Theming ಮತ್ತು Polish',

  'Layout Rules, Constraints, and Composition':
    'Layout Rules, Constraints ಮತ್ತು Composition',
  'Scrollables, Lists, Grids, and Slivers':
    'Scrollables, Lists, Grids ಮತ್ತು Slivers',
  'Visual Polish, Media, and Responsive Screens':
    'Visual Polish, Media ಮತ್ತು Responsive Screens',
  'Animations, Transitions, and Custom Paint':
    'Animations, Transitions ಮತ್ತು Custom Paint',

  'State Fundamentals and setState': 'State ಮೂಲಭೂತಗಳು ಮತ್ತು setState',
  'Provider and ChangeNotifier': 'Provider ಮತ್ತು ChangeNotifier',
  'Riverpod and Modern Provider Patterns':
    'Riverpod ಮತ್ತು Modern Provider Patterns',
  'Bloc, Cubit, GetX, and State Machines':
    'Bloc, Cubit, GetX ಮತ್ತು State Machines',
  'Immutability, Architecture, and Real App Patterns':
    'Immutability, Architecture ಮತ್ತು Real App Patterns',

  'HTTP, REST, and Request Lifecycle': 'HTTP, REST ಮತ್ತು Request Lifecycle',
  'JSON, Models, and API Architecture':
    'JSON, Models ಮತ್ತು API Architecture',
  'Local Storage and Offline Data': 'Local Storage ಮತ್ತು Offline Data',
  'Streams, Firebase, Uploads, and Testing':
    'Streams, Firebase, Uploads ಮತ್ತು Testing',

  'Platform Channels and Native Bridges':
    'Platform Channels ಮತ್ತು Native Bridges',
  'Plugins, Permissions, and Device APIs':
    'Plugins, Permissions ಮತ್ತು Device APIs',
  'Isolates, Background Work, and Notifications':
    'Isolates, Background Work ಮತ್ತು Notifications',
  'FFI, Configuration, Debugging, and Tool Choice':
    'FFI, Configuration, Debugging ಮತ್ತು Tool Choice',

  'Testing Foundation': 'Testing ಅಡಿಪಾಯ',
  'Widget and Integration Testing': 'Widget ಮತ್ತು Integration Testing',
  'Build Modes, Flavors, and Automation':
    'Build Modes, Flavors ಮತ್ತು Automation',
  'Stores, Platforms, and Release Readiness':
    'Stores, Platforms ಮತ್ತು Release Readiness',
}

const topicTitlesKn = {
  'm0-t1': 'Dart SDK install ಮಾಡಿ verify ಮಾಡುವುದು',
  'm0-t2': 'ನಿಮ್ಮ ಮೊದಲ Dart program',
  'm0-t3': 'ಎರಡು compilers: JIT ಮತ್ತು AOT',
  'm0-t4': 'DartPad: browser ಒಳಗಿನ REPL',
  'm0-t5': 'var, final, const: ಮೂರು ಬೇರೆ ಸ್ವಭಾವಗಳು',
  'm0-t6': 'Built-in Types: int, double, num, String, bool',
  'm0-t7': 'Sound Null Safety: ?, !, late, ??',
  'm0-t8': 'String Interpolation ಮತ್ತು Multi-line Strings',
  'm0-t9': 'Type Inference vs Explicit Types',
  'm0-t10': 'if, else, switch: Pattern Matching ಜೊತೆ branching',
  'm0-t11': 'for, for-in, while: Dart loops',
  'm0-t12': 'List, Set, Map: ಯಾವಾಗ ಯಾವುದನ್ನು ಬಳಸುವುದು',
  'm0-t13': 'Spread, Collection-if, Collection-for',
  'm0-t14': 'Functions ಮತ್ತು Arrow Syntax',
  'm0-t15': 'Optional, Named ಮತ್ತು Required Parameters',
  'm0-t16': 'Closures ಮತ್ತು Higher-Order Functions',
  'm0-t17': 'Classes, Constructors ಮತ್ತು Initializer Lists',
  'm0-t18': 'Inheritance, Abstract Classes ಮತ್ತು extends',
  'm0-t19': 'with ಬಳಸಿ Mixins: inheritance ಬದಲು composition',
  'm0-t20': 'Generics ಮತ್ತು Type Parameters',
  'm0-t21': 'Future, async, await: ನಿಮ್ಮ ಮೊದಲ async',
  'm0-t22': 'pubspec.yaml, pub.dev ಮತ್ತು packages ಸೇರಿಸುವುದು',
  'm0-t23': 'Enums ಮತ್ತು Enhanced Enums',
  'm0-t24': 'Records ಮತ್ತು Destructuring',
  'm0-t25': 'Sealed Classes ಮತ್ತು Exhaustive Switching',
  'm0-t26': 'Extension Methods',
  'm0-t27': 'Exception Handling: try, catch, finally, throw',

  'm1-t1': 'Flutter SDK setup ಮತ್ತು flutter doctor',
  'm1-t2': 'Project Structure: lib, pubspec, android, ios',
  'm1-t3': 'main(), runApp() ಮತ್ತು Widget Tree',
  'm1-t4': 'MaterialApp vs CupertinoApp vs WidgetsApp',
  'm1-t5': 'Hot Reload vs Hot Restart vs Full Restart',
  'm1-t6': 'Flutter ನಲ್ಲಿ ಎಲ್ಲವೂ Widget',
  'm1-t7': 'StatelessWidget: pure rebuilds',
  'm1-t8': 'StatefulWidget ಮತ್ತು State<T>',
  'm1-t9': 'setState: rebuild trigger',
  'm1-t10': 'BuildContext ಸರಳವಾಗಿ',
  'm1-t11': 'Keys: ValueKey, ObjectKey, GlobalKey',
  'm1-t12': 'Scaffold Slots: ಬಾಳೆ ಎಲೆ layout',
  'm1-t13': 'AppBar: title, leading, actions',
  'm1-t14': 'BottomNavigationBar ಮತ್ತು NavigationBar',
  'm1-t15': 'Drawer ಮತ್ತು EndDrawer',
  'm1-t16': 'FloatingActionButton ಮತ್ತು SnackBar',
  'm1-t17': 'Container, Padding, Center',
  'm1-t18': 'Row, Column ಮತ್ತು Main/Cross Axis',
  'm1-t19': 'Expanded, Flexible ಮತ್ತು Flex Distribution',
  'm1-t20': 'SizedBox, Spacer ಮತ್ತು Gap helpers',
  'm1-t21': 'SafeArea ಮತ್ತು MediaQuery',
  'm1-t22': 'Text ಮತ್ತು TextStyle hierarchy',
  'm1-t23': 'Image.asset, Image.network ಮತ್ತು FadeInImage',
  'm1-t24': 'Buttons: Elevated, Outlined, Text, Icon',
  'm1-t25': 'TextField ಮತ್ತು Form basics',
  'm1-t26': 'Navigator.push ಮತ್ತು Navigator.pop',
  'm1-t27': 'Named Routes ಮತ್ತು Route Arguments',
  'm1-t28': 'GoRouter ಬಳಸಿ modern routing',
  'm1-t29': 'ThemeData ಮತ್ತು Material 3',
  'm1-t30': 'Dark Mode ಮತ್ತು Dynamic Theming',

  'm2-t1': 'Flutter layout mental model: constraints ಕೆಳಗೆ, sizes ಮೇಲೆ',
  'm2-t2': 'BoxConstraints, Intrinsic Size ಮತ್ತು overflow ಏಕೆ ಬರುತ್ತದೆ',
  'm2-t3': 'Row, Column, MainAxisAlignment ಮತ್ತು CrossAxisAlignment',
  'm2-t4': 'Expanded, Flexible, Spacer ಮತ್ತು FractionallySizedBox',
  'm2-t5': 'Stack, Positioned, Align ಮತ್ತು overlay-style UI',
  'm2-t6': 'Wrap, Flow, Chips ಮತ್ತು responsive lines',
  'm2-t7': 'Reusable layout widgets ಮತ್ತು composition patterns',
  'm2-t8': 'SingleChildScrollView vs ListView vs CustomScrollView',
  'm2-t9': 'ListView.builder, ListTile, separators ಮತ್ತು empty states',
  'm2-t10': 'GridView, SliverGrid ಮತ್ತು responsive card counts',
  'm2-t11': 'SliverAppBar, SliverList ಮತ್ತು collapsing headers',
  'm2-t12': 'NestedScrollView, TabBarView ಮತ್ತು coordinated scrolling',
  'm2-t13': 'Pull to refresh, ScrollController ಮತ್ತು infinite loading',
  'm2-t14': 'Performance basics: const, builders, RepaintBoundary ಮತ್ತು keys',
  'm2-t15': 'Cards, Material, InkWell ಮತ್ತು tap feedback',
  'm2-t16': 'ClipRRect, BorderRadius, shadows, gradients ಮತ್ತು ShapeBorder',
  'm2-t17': 'Images, AspectRatio, BoxFit, placeholders ಮತ್ತು error builders',
  'm2-t18': 'Responsive LayoutBuilder ಮತ್ತು breakpoints',
  'm2-t19': 'SafeArea, insets, keyboard ಮತ್ತು view padding',
  'm2-t20': 'Theme extensions, ColorScheme, TextTheme ಮತ್ತು design tokens',
  'm2-t21': 'Accessibility: semantics, contrast, text scale ಮತ್ತು tap targets',
  'm2-t22': 'Implicit animations: AnimatedContainer, AnimatedOpacity, AnimatedAlign',
  'm2-t23': 'Explicit animations: AnimationController, Tween, CurvedAnimation',
  'm2-t24': 'AnimatedBuilder, TweenAnimationBuilder ಮತ್ತು staggered motion',
  'm2-t25': 'Hero animations ಮತ್ತು page transitions',
  'm2-t26': 'CustomPaint ಮತ್ತು Canvas basics',
  'm2-t27': 'GestureDetector, Draggable, Dismissible ಮತ್ತು interactive cards',
  'm2-t28': 'Layout debugging toolkit: Flutter Inspector, Debug Paint ಮತ್ತು DevTools',

  'm3-t1': 'State ಅಂದರೆ ಏನು? Ephemeral vs App State',
  'm3-t2': 'setState lifecycle ಮತ್ತು rebuild boundaries',
  'm3-t3': 'State ಮೇಲೆತ್ತಿ, callbacks ಕೆಳಗೆ ಕಳುಹಿಸುವುದು',
  'm3-t4': 'ValueNotifier ಮತ್ತು ValueListenableBuilder',
  'm3-t5': 'InheritedWidget ಮತ್ತು BuildContext dependency lookup',
  'm3-t6': 'Local, shared ಮತ್ತು persistent state ಆಯ್ಕೆ',
  'm3-t7': 'Provider setup ಮತ್ತು ChangeNotifier basics',
  'm3-t8': 'context.watch, context.read ಮತ್ತು Consumer',
  'm3-t9': 'MultiProvider ಮತ್ತು feature controllers',
  'm3-t10': 'Selector ಮತ್ತು rebuild optimization',
  'm3-t11': 'Provider ಜೊತೆ async loading, error ಮತ್ತು retry',
  'm3-t12': 'Riverpod setup: ProviderScope, Provider ಮತ್ತು ConsumerWidget',
  'm3-t13': 'StateProvider ಮತ್ತು NotifierProvider',
  'm3-t14': 'FutureProvider, StreamProvider ಮತ್ತು AsyncValue',
  'm3-t15': 'Provider families, autoDispose ಮತ್ತು keepAlive',
  'm3-t16': 'Riverpod providers test ಮಾಡುವುದು',
  'm3-t17': 'Cubit basics: state ಹೊರಗೆ, methods ಒಳಗೆ',
  'm3-t18': 'Bloc events, states ಮತ್ತು transitions',
  'm3-t19': 'BlocBuilder, BlocListener ಮತ್ತು BlocConsumer',
  'm3-t20': 'GetX reactive state ಮತ್ತು ಎಲ್ಲಿ ಜಾಗ್ರತೆ ಬೇಕು',
  'm3-t21': 'Forms, payments ಮತ್ತು workflows ಗೆ state machines',
  'm3-t22': 'Immutability, copyWith, Equatable ಮತ್ತು freezed',
  'm3-t23': 'Derived state, selectors ಮತ್ತು computed values',
  'm3-t24': 'Repository, Controller ಮತ್ತು UI separation',
  'm3-t25': 'Feeds ಗೆ pagination state',
  'm3-t26': 'State management decision guide',

  'm4-t1': 'Mobile apps servers ಜೊತೆ ಹೇಗೆ ಮಾತನಾಡುತ್ತವೆ',
  'm4-t2': 'HTTP methods: GET, POST, PUT, PATCH, DELETE',
  'm4-t3': 'Status codes ಮತ್ತು response handling',
  'm4-t4': 'Query parameters, headers ಮತ್ತು request body',
  'm4-t5': 'Futures, async, await ಮತ್ತು timeout',
  'm4-t6': 'REST API shape ಮತ್ತು resource URLs',
  'm4-t7': 'JSON basics: decode, read ಮತ್ತು guard types',
  'm4-t8': 'Model classes ಮತ್ತು fromJson',
  'm4-t9': 'Nested JSON ಮತ್ತು lists',
  'm4-t10': 'Generated models ಗಾಗಿ json_serializable',
  'm4-t11': 'Dio setup ಮತ್ತು interceptors',
  'm4-t12': 'Dio error handling ಮತ್ತು retries',
  'm4-t13': 'Data ಗಾಗಿ repository pattern',
  'm4-t14': 'Pagination ಮತ್ತು infinite scroll',
  'm4-t15': 'Pull to refresh ಮತ್ತು cache refresh',
  'm4-t16': 'GraphQL basics',
  'm4-t17': 'ಸಣ್ಣ local values ಗಾಗಿ SharedPreferences',
  'm4-t18': 'Tokens ಗಾಗಿ secure storage',
  'm4-t19': 'Relational local database ಗಾಗಿ sqflite',
  'm4-t20': 'Fast local boxes ಗಾಗಿ Hive',
  'm4-t21': 'SharedPreferences, Hive, sqflite ಅಥವಾ Secure Storage ಆಯ್ಕೆ',
  'm4-t22': 'Offline-first cache strategy',
  'm4-t23': 'Live data ಗಾಗಿ Streams',
  'm4-t24': 'StreamSubscription ಮತ್ತು cancellation',
  'm4-t25': 'Firebase setup: Auth, Firestore ಮತ್ತು Storage',
  'm4-t26': 'Firestore CRUD ಮತ್ತು realtime lists',
  'm4-t27': 'File uploads ಮತ್ತು image storage',
  'm4-t28': 'Data layer testing ಮತ್ತು mock APIs',

  'm5-t1': 'Flutter ಗೆ native access ಏಕೆ ಬೇಕು',
  'm5-t2': 'MethodChannel basics',
  'm5-t3': 'MethodChannel ಮೂಲಕ arguments ಕಳುಹಿಸುವುದು',
  'm5-t4': 'PlatformException ಮತ್ತು friendly errors',
  'm5-t5': 'Continuous native data ಗಾಗಿ EventChannel',
  'm5-t6': 'BasicMessageChannel',
  'm5-t7': 'Plugin structure',
  'm5-t8': 'Permissions lifecycle',
  'm5-t9': 'Camera ಮತ್ತು Image Picker',
  'm5-t10': 'Location ಮತ್ತು Geolocator',
  'm5-t11': 'Contacts, files ಮತ್ತು share sheets',
  'm5-t12': 'App lifecycle',
  'm5-t13': 'Platform views',
  'm5-t14': 'Main isolate vs background isolate',
  'm5-t15': 'Simple heavy work ಗಾಗಿ compute',
  'm5-t16': 'Jank ಇಲ್ಲದೆ long JSON parsing',
  'm5-t17': 'Image processing ಮತ್ತು filters',
  'm5-t18': 'WorkManager ಜೊತೆ background work',
  'm5-t19': 'Local notifications',
  'm5-t20': 'FCM ಜೊತೆ push notifications',
  'm5-t21': 'Deep links ಮತ್ತು app links',
  'm5-t22': 'FFI basics',
  'm5-t23': 'Android ಮತ್ತು iOS configuration files',
  'm5-t24': 'Platform channel issues debug ಮಾಡುವುದು',
  'm5-t25': 'Secure native configuration',
  'm5-t26': 'ಸರಿಯಾದ advanced tool ಆಯ್ಕೆ',

  'm6-t1': 'Testing ಏಕೆ ಮುಖ್ಯ',
  'm6-t2': 'Test pyramid',
  'm6-t3': 'package:test ಬಳಸಿ unit tests',
  'm6-t4': 'Arrange, Act, Assert',
  'm6-t5': 'Fakes, mocks ಮತ್ತು stubs',
  'm6-t6': 'Repositories ಮತ್ತು services test ಮಾಡುವುದು',
  'm6-t7': 'Widget test basics',
  'm6-t8': 'Finders, matchers ಮತ್ತು keys',
  'm6-t9': 'pump ಮತ್ತು pumpAndSettle',
  'm6-t10': 'Forms ಮತ್ತು validation test ಮಾಡುವುದು',
  'm6-t11': 'Golden tests',
  'm6-t12': 'Integration tests',
  'm6-t13': 'Debug, profile ಮತ್ತು release builds',
  'm6-t14': 'Flavors ಮತ್ತು build variants',
  'm6-t15': 'Environment configuration',
  'm6-t16': 'Android signing ಮತ್ತು app bundles',
  'm6-t17': 'iOS signing ಮತ್ತು TestFlight',
  'm6-t18': 'CI/CD basics',
  'm6-t19': 'Scheduled ಮತ್ತು manual CI runs',
  'm6-t20': 'Play Store ಮತ್ತು App Store readiness',
  'm6-t21': 'Web ಮತ್ತು desktop builds',
  'm6-t22': 'Release checklist ಮತ್ತು rollback thinking',
}

export const kn = {
  // Keep topic titles in English. Add only explanation fields here:
  // explain, analogy, theory, whyItMatters, steps, pitfalls, tryIt, takeaway.
  topics: {},
  ui: {
    thinkOfItLike: 'ಹೀಗೆ imagine ಮಾಡಿ',
    theFullStory: 'Full story',
    whyThisMatters: 'ಇದು ಯಾಕೆ important',
    stepByStep: 'Step by step',
    example: 'ಉದಾಹರಣೆ',
    watchOutFor: 'Careful ಇಲ್ಲಿ',
    tryItYourself: 'ನೀವೇ try ಮಾಡಿ',
    keyTakeaway: 'Main takeaway',
    tutorial: 'ಪಾಠ',
    hide: 'Hide ಮಾಡಿ',
    markComplete: 'Done ಅಂತ mark ಮಾಡಿ',
    markIncomplete: 'Done remove ಮಾಡಿ',
  },
}
