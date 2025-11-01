        function openModal() {
            document.getElementById('inspirationModal').classList.add('active');
        }

        function closeModal() {
            document.getElementById('inspirationModal').classList.remove('active');
        }

        // Close modal when clicking outside
        window.onclick = function(event) {
            const modal = document.getElementById('inspirationModal');
            if (event.target == modal) {
                closeModal();
            }
        }