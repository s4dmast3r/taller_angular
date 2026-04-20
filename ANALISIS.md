# ANALISIS

## 1. ¿Por qué usamos un Observable y un .subscribe() en lugar de simplemente asignar el resultado de la función http.get() a nuestra variable?

Usamos Observable y subscribe porque los datos de http.get no llegan de inmediato. La peticion se hace de forma asincrona, asi que Angular no recibe la lista de series en el mismo instante, sino despues. Por eso no se puede guardar directamente como si ya fueran los datos finales.

Con subscribe esperamos la respuesta y, cuando llega, ahi si podemos guardar las series en la variable, calcular el promedio y mostrar la informacion en pantalla.

## 2. ¿Qué sucede si olvidamos declarar nuestro SerieListComponent en el arreglo de declarations del módulo, pero intentamos usar su selector en el app.component.html?

Si no declaramos SerieListComponent en declarations del modulo, Angular no lo reconoce como parte de la aplicacion. Entonces, si intentamos usar su selector en app.component.html, va a aparecer un error porque Angular no sabe que ese componente existe.

En pocas palabras, crear el componente no es suficiente. Tambien hay que declararlo en el modulo para que Angular pueda usarlo correctamente.
