      function foBootFailureReason(threeReady,styleFailed){
        return !threeReady?'Oyun motoru yüklenemedi. İnternet bağlantısını kontrol et.':styleFailed?'Arayüz kaynağı yüklenemedi. İnternet bağlantısını kontrol et.':'';
      }
      function foRenderBootFailure(document,message){
        document.getElementById('fo-boot-error-text').textContent=message;
        document.getElementById('fo-boot-error').style.display='flex';
        document.getElementById('btn-deploy').disabled=true;
      }
export { foBootFailureReason, foRenderBootFailure };
