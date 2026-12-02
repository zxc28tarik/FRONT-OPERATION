      function foBootFailureReason(threeReady,styleFailed){
        return !threeReady?'Oyun motoru yüklenemedi. İnternet bağlantısını kontrol et.':styleFailed?'Arayüz kaynağı yüklenemedi. İnternet bağlantısını kontrol et.':'';
      }
export { foBootFailureReason };
