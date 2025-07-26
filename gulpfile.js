const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const cleanCSS = require('gulp-clean-css');
const rename = require('gulp-rename');
const sourcemaps = require('gulp-sourcemaps');
const autoprefixer = require('gulp-autoprefixer');
const browserSync = require('browser-sync').create();
const uglify = require('gulp-uglify');
const imagemin = require('gulp-imagemin');
const del = require('del');
const concat = require('gulp-concat');
const plumber = require('gulp-plumber');
const notify = require('gulp-notify');

// Rutas de archivos
const paths = {
  scss: {
    src: 'scss/**/*.scss',
    main: 'scss/main.scss',
    dest: 'css/'
  },
  js: {
    src: 'js/**/*.js',
    dest: 'dist/js/'
  },
  images: {
    src: 'images/**/*',
    dest: 'dist/images/'
  },
  html: {
    src: '*.html'
  },
  dist: 'dist/'
};

// Tarea para limpiar la carpeta de distribución
function clean() {
  return del([paths.dist]);
}

// Tarea para compilar Sass
function compileSass() {
  return gulp.src(paths.scss.main)
    .pipe(plumber({
      errorHandler: notify.onError({
        title: 'Sass Error',
        message: '<%= error.message %>'
      })
    }))
    .pipe(sourcemaps.init())
    .pipe(sass({
      outputStyle: 'expanded',
      includePaths: ['node_modules']
    }).on('error', sass.logError))
    .pipe(autoprefixer({
      cascade: false,
      grid: true
    }))
    .pipe(sourcemaps.write('.'))
    .pipe(gulp.dest(paths.scss.dest))
    .pipe(browserSync.stream());
}

// Tarea para minificar CSS
function minifyCSS() {
  return gulp.src('css/styles.css')
    .pipe(cleanCSS({
      level: 2,
      compatibility: 'ie8'
    }))
    .pipe(rename({
      suffix: '.min'
    }))
    .pipe(gulp.dest(paths.scss.dest))
    .pipe(browserSync.stream());
}

// Tarea para procesar JavaScript
function processJS() {
  return gulp.src([
    'js/**/*.js',
    '!js/**/*.min.js' // Excluir archivos ya minificados
  ])
    .pipe(plumber({
      errorHandler: notify.onError({
        title: 'JS Error',
        message: '<%= error.message %>'
      })
    }))
    .pipe(sourcemaps.init())
    .pipe(concat('script.js'))
    .pipe(sourcemaps.write('.'))
    .pipe(gulp.dest(paths.js.dest))
    .pipe(uglify())
    .pipe(rename({
      suffix: '.min'
    }))
    .pipe(gulp.dest(paths.js.dest))
    .pipe(browserSync.stream());
}

// Tarea para optimizar imágenes
function optimizeImages() {
  return gulp.src(paths.images.src)
    .pipe(imagemin([
      imagemin.gifsicle({ interlaced: true }),
      imagemin.mozjpeg({ quality: 85, progressive: true }),
      imagemin.optipng({ optimizationLevel: 5 }),
      imagemin.svgo({
        plugins: [
          { removeViewBox: true },
          { cleanupIDs: false }
        ]
      })
    ]))
    .pipe(gulp.dest(paths.images.dest));
}

// Tarea para copiar archivos HTML
function copyHTML() {
  return gulp.src(paths.html.src)
    .pipe(gulp.dest(paths.dist))
    .pipe(browserSync.stream());
}

// Tarea para iniciar el servidor de desarrollo
function serve() {
  browserSync.init({
    server: {
      baseDir: './',
      index: 'index.html'
    },
    port: 3000,
    open: true,
    notify: false
  });
}

// Tarea para recargar el navegador
function reload(done) {
  browserSync.reload();
  done();
}

// Tarea para vigilar cambios en archivos
function watchFiles() {
  gulp.watch(paths.scss.src, gulp.series(compileSass, minifyCSS));
  gulp.watch(paths.js.src, processJS);
  gulp.watch(paths.html.src, reload);
  gulp.watch(paths.images.src, optimizeImages);
}

// Tarea de desarrollo completa con Sass y CSS
function buildCSS() {
  return gulp.series(compileSass, minifyCSS)();
}

// Tarea para crear build de producción
const buildProd = gulp.series(
  clean,
  gulp.parallel(
    buildCSS,
    processJS,
    optimizeImages,
    copyHTML
  )
);

// Tarea de desarrollo
const dev = gulp.series(
  compileSass,
  minifyCSS,
  gulp.parallel(serve, watchFiles)
);

// Tarea solo para Sass (equivalente a npm run sass)
const sassOnly = gulp.series(compileSass, minifyCSS);

// Tarea para Sass comprimido
function sassCompressed() {
  return gulp.src(paths.scss.main)
    .pipe(plumber({
      errorHandler: notify.onError({
        title: 'Sass Error',
        message: '<%= error.message %>'
      })
    }))
    .pipe(sass({
      outputStyle: 'compressed',
      includePaths: ['node_modules']
    }).on('error', sass.logError))
    .pipe(autoprefixer({
      cascade: false,
      grid: true
    }))
    .pipe(rename({
      suffix: '.min'
    }))
    .pipe(gulp.dest(paths.scss.dest))
    .pipe(browserSync.stream());
}

// Tarea de watch para Sass comprimido
const sassCompressedWatch = gulp.series(
  sassCompressed,
  function watchSassCompressed() {
    gulp.watch(paths.scss.src, sassCompressed);
  }
);

// Exportar tareas
exports.clean = clean;
exports.sass = compileSass;
exports.css = minifyCSS;
exports.js = processJS;
exports.images = optimizeImages;
exports.html = copyHTML;
exports.serve = serve;
exports.watch = watchFiles;

// Tareas principales
exports.build = buildProd;
exports.dev = dev;
exports.default = dev;

// Tareas específicas de Sass (compatibles con npm scripts)
exports['sass-only'] = sassOnly;
exports['sass-compressed'] = sassCompressed;
exports['sass-compressed-watch'] = sassCompressedWatch;

// Tareas individuales de CSS
exports['build-css'] = buildCSS;
exports['build-min'] = gulp.series(compileSass, minifyCSS);