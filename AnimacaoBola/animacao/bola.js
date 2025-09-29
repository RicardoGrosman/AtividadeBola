function Bola(context, x, y, velocidadeX, velocidadeY, cor, raio) {
   this.context = context;
   this.x = x || 0;
   this.y = y || 0;
   this.velocidadeX = velocidadeX || 0;
   this.velocidadeY = velocidadeY || 0;
   this.cor = cor || 'black';
   this.raio = raio || 10;
}
Bola.prototype = {
   atualizar: function() {
      var ctx = this.context;

      // Rebater nas paredes e contar toques
      if (this.x < this.raio || this.x > ctx.canvas.width - this.raio) {
         this.velocidadeX *= -1;
         contadorToques++;
         atualizarContador();
      }

      if (this.y < this.raio || this.y > ctx.canvas.height - this.raio) {
         this.velocidadeY *= -1;
         contadorToques++;
         atualizarContador();
      }

      this.x += this.velocidadeX;
      this.y += this.velocidadeY;
   },
   desenhar: function() {
      var ctx = this.context;
      ctx.save();
      ctx.fillStyle = this.cor;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.raio, 0, 2 * Math.PI, false);
      ctx.fill();
      ctx.restore();
   }
}
