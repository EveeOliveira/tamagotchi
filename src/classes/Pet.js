class Pet {
    constructor(canvas){
        this.fome = 0;
        this.felicidade = 100;
        this.energia = 100;
        this.width = 100;
        this.height = 100;
        this.position = {
            x: canvas.width / 2 - this.width / 2,
            y: canvas.height / 2 - this.height / 2,
        }
    }

    draw(ctx){
        ctx.fillStyle = "#ffc2d2";
        ctx.fillRect (this.position.x, this.position.y, this.width, this.height);
    }
}

export default Pet;