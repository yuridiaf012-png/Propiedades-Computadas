const app = Vue.createApp({
    data(){
        return{
            prendas: [
            { nombre: "Pantalon", cantidad: 1, precio: 350 },
            { nombre: "Playera", cantidad: 1, precio: 250 },
            ],
            nuevo: {
                nombre: "",
                cantidad: 1,
                precio: 0
            },
        }
    },
    computed: {
        totalPrendas() {
            return this.prendas.reduce((total, item) => total + parseInt(item.cantidad || 0), 0);
        },
        subtotal() {
            return this.prendas.reduce(
                (s, p) => s + (p.cantidad * p.precio), 0
            );
        },
        iva() {
            return (this.subtotal * 0.16).toFixed(2);
        },
        total() {
            return (parseFloat(this.subtotal) + parseFloat(this.iva)).toFixed(2);
        }
    },
    methods:{
        agregar() {
            if (this.nuevo.nombre && this.nuevo.precio > 0) {
                this.prendas.push({ ...this.nuevo });
                this.nuevo.nombre = "";
                this.nuevo.cantidad = 1;
                this.nuevo.precio = 0;
            }
        },
        eliminar(index) {
            this.prendas.splice(index, 1);
        }  
    }
});
const app1 = app.mount('#componente')
