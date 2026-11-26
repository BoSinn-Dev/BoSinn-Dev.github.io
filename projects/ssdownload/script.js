const themeList = [
    { key: 'violet',   mode: 'dark',  color: '#a855f7', particle: '168, 85, 247', name: { ru: 'Фиолетовая', en: 'Violet' } },
    { key: 'ocean',    mode: 'dark',  color: '#38bdf8', particle: '56, 189, 248', name: { ru: 'Океан', en: 'Ocean' } },
    { key: 'emerald',  mode: 'dark',  color: '#34d399', particle: '52, 211, 153', name: { ru: 'Изумруд', en: 'Emerald' } },
    { key: 'amber',    mode: 'dark',  color: '#fbbf24', particle: '251, 191, 36', name: { ru: 'Янтарь', en: 'Amber' } },
    { key: 'rose',     mode: 'dark',  color: '#fb7185', particle: '251, 113, 133', name: { ru: 'Роза', en: 'Rose' } },
    { key: 'crimson',  mode: 'dark',  color: '#ef4444', particle: '239, 68, 68', name: { ru: 'Багровая', en: 'Crimson' } },
    { key: 'nord',     mode: 'dark',  color: '#88c0d0', particle: '136, 192, 208', name: { ru: 'Норд', en: 'Nord' } },
    { key: 'graphite', mode: 'dark',  color: '#9ca3af', particle: '156, 163, 175', name: { ru: 'Графит', en: 'Graphite' } },
    { key: 'neon',     mode: 'dark',  color: '#d946ef', particle: '217, 70, 239', name: { ru: 'Неон', en: 'Neon' } },
    { key: 'light',    mode: 'light', color: '#7c3aed', particle: '124, 58, 237', name: { ru: 'Светлая', en: 'Light' } },
    { key: 'sand',     mode: 'light', color: '#d97706', particle: '217, 119, 6', name: { ru: 'Песок', en: 'Sand' } },
    { key: 'mint',     mode: 'light', color: '#0d9488', particle: '13, 148, 136', name: { ru: 'Мята', en: 'Mint' } }
];

const themeState = { key: 'violet', particle: '168, 85, 247' };

(function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0;
    const particles = [];
    const count = window.matchMedia('(max-width: 768px)').matches ? 42 : 80;

    function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = window.innerWidth;
        h = window.innerHeight;
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
        canvas.style.width = w + 'px';
        canvas.style.height = h + 'px';
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    window.addEventListener('resize', resize);
    resize();

    class Particle {
        constructor() { this.reset(true); }
        reset(init) {
            this.x = Math.random() * w;
            this.y = init ? Math.random() * h : -20 - Math.random() * 60;
            this.size = Math.random() * 2.1 + 1.1;
            this.speedY = Math.random() * 0.5 + 0.22;
            this.speedX = (Math.random() - 0.5) * 0.16;
            this.opacity = Math.random() * 0.32 + 0.12;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.y > h + 12) { this.reset(false); this.x = Math.random() * w; }
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${themeState.particle}, ${this.opacity})`;
            ctx.fill();
        }
    }

    for (let i = 0; i < count; i++) particles.push(new Particle());

    function render() {
        ctx.clearRect(0, 0, w, h);
        for (const p of particles) p.draw();
    }

    if (reduceMotion) { render(); return; }

    function animate() {
        ctx.clearRect(0, 0, w, h);
        ctx.shadowColor = `rgba(${themeState.particle}, 0.35)`;
        ctx.shadowBlur = 10;
        for (const p of particles) { p.update(); p.draw(); }
        ctx.shadowBlur = 0;
        requestAnimationFrame(animate);
    }
    animate();
})();

const categories = [
    { key: 'montegs', label: { ru: 'Montegs', en: 'Montegs' }, header: { ru: 'Инструменты от Montegs | github.com/softmethod', en: 'Tools from Montegs | github.com/softmethod' }, desc: { ru: 'Артефакты, журналы и анализ модов.', en: 'Artifacts, journals and mod analysis.' } },
    { key: 'orbdiff', label: { ru: 'OrbDiff', en: 'OrbDiff' }, header: { ru: 'Инструменты от OrbDiff | github.com/orbdiff', en: 'Tools from OrbDiff | github.com/orbdiff' }, desc: { ru: 'Prefetch, BAM, USN, память, процессы, USB и строки.', en: 'Prefetch, BAM, USN, memory, processes, USB and strings.' } },
    { key: 'spokwn', label: { ru: 'Spokwn', en: 'Spokwn' }, header: { ru: 'Инструменты от Spokwn | github.com/spokwn', en: 'Tools from Spokwn | github.com/spokwn' }, desc: { ru: 'BAM, журналы, кэш активностей, сервисы, процессы и пути.', en: 'BAM, journals, activity cache, services, processes and paths.' } },
    { key: 'detectac', label: { ru: 'DetectAC', en: 'DetectAC' }, header: { ru: 'Инструменты от DetectAC | detect.ac', en: 'Tools from DetectAC | detect.ac' }, desc: { ru: 'Бесплатные инструменты DetectAC для анализа артефактов Windows.', en: 'Free DetectAC tools for Windows artifact analysis.' } },
    { key: 'scripts', label: { ru: 'Scripts', en: 'Scripts' }, header: { ru: 'Полезные PowerShell скрипты', en: 'Useful PowerShell scripts' }, desc: { ru: 'Скрипты для анализа.', en: 'Scripts for analysis.' } },
    { key: 'nirsoft', label: { ru: 'NirSoft', en: 'NirSoft' }, header: { ru: 'Утилиты NirSoft | nirsoft.net', en: 'NirSoft utilities | nirsoft.net' }, desc: { ru: 'Утилиты для событий, USB, реестра, ShellBags и Prefetch.', en: 'Portable utilities for events, USB, registry, ShellBags and Prefetch.' } },
    { key: 'ericzimmerman', label: { ru: 'EricZimmerman', en: 'EricZimmerman' }, header: { ru: 'Инструменты Eric Zimmerman | ericzimmerman.github.io', en: 'Eric Zimmerman tools | ericzimmerman.github.io' }, desc: { ru: 'Amcache, журналы событий, Jump Lists, реестр, ShellBags, SRUM, MFT.', en: 'Amcache, event logs, Jump Lists, registry, ShellBags, SRUM, MFT.' } },
    { key: 'others', label: { ru: 'Others', en: 'Others' }, header: { ru: 'Различные инструменты сообщества', en: 'Various community tools' }, desc: { ru: 'Декомпиляторы, hex-редакторы, поиск файлов, Java сканеры, криминалистика.', en: 'Decompilers, hex editors, file search, Java scanners, forensics.' } },
    { key: 'decompilers', label: { ru: 'Decompilers', en: 'Decompilers' }, header: { ru: 'Java декомпиляторы и редакторы байт-кода', en: 'Java decompilers and bytecode editors' }, desc: { ru: 'Инструменты для анализа и декомпиляции Java классов.', en: 'Java class analysis and decompilation tools.' } },
    { key: 'echo', label: { ru: 'Echo', en: 'Echo' }, header: { ru: 'Инструменты Echo', en: 'Echo tools' }, desc: { ru: 'Инструменты для анализа артефактов Windows.', en: 'Tools for Windows artifact analysis.' } }
];

const allTools = [
    { name: 'MontegsArtifactsViewer', desc: { ru: 'Просмотр артефактов Windows', en: 'Windows artifacts viewer' }, category: 'montegs', links: ['https://github.com/softmethod/MontegsArtifactsViewer'], fileName: 'MontegsArtifactsViewer.jar' },
    { name: 'MontegsJournal', desc: { ru: 'Анализ NTFS журналов', en: 'NTFS journal analysis' }, category: 'montegs', links: ['https://github.com/softmethod/MontegsJournal'], fileName: 'MontegsJournal.jar' },
    { name: 'MontegsModAnalyzer', desc: { ru: 'Анализ модов и их артефактов', en: 'Mod and artifact analysis' }, category: 'montegs', links: ['https://github.com/softmethod/MontegsModAnalyzer'], fileName: 'MontegsModAnalyzer.jar' },
    { name: 'Amcache Parser', desc: { ru: 'Парсит AMCache с YARA', en: 'Parses AMCache with YARA' }, category: 'orbdiff', links: ['https://github.com/Orbdiff/AmcacheParser/releases/latest/download/AmcacheParser.exe'], fileName: 'AmcacheParser.exe' },
    { name: 'DPS Analyzer', desc: { ru: 'Анализирует память DPS', en: 'Analyzes DPS memory' }, category: 'orbdiff', links: ['https://github.com/Orbdiff/DPS-Analyzer/releases/latest/download/dpsanalyzer.exe'], fileName: 'dpsanalyzer.exe' },
    { name: 'Journal Parser', desc: { ru: 'Парсит записи NTFS USNJournal', en: 'Parses NTFS USNJournal entries' }, category: 'orbdiff', links: ['https://github.com/Orbdiff/JournalParser/releases/latest/download/JournalParser.exe'], fileName: 'JournalParser.exe' },
    { name: 'USB Detector', desc: { ru: 'Определяет историю USB устройств', en: 'Detects USB device history' }, category: 'orbdiff', links: ['https://github.com/Orbdiff/USBDetector/releases/latest/download/USBDetector.exe'], fileName: 'USBDetector.exe' },
    { name: 'Bam Check Restart', desc: { ru: 'Определяет дату создания BAM', en: 'Detects BAM creation date' }, category: 'orbdiff', links: ['https://github.com/Orbdiff/BAM-CheckRestart/releases/download/v2.0.2/BAMCheckRestart.exe'], fileName: 'BAMCheckRestart.exe' },
    { name: 'Fileless', desc: { ru: 'Обнаружение безфайловых угроз через EventLog', en: 'Fileless detection via EventLog' }, category: 'orbdiff', links: ['https://github.com/Orbdiff/Fileless/releases/latest/download/fileless.exe'], fileName: 'fileless.exe' },
    { name: 'PF Trace', desc: { ru: 'Анализ Prefetch для Rundll32/Regsvr32', en: 'Prefetch analysis for Rundll32/Regsvr32' }, category: 'orbdiff', links: ['https://github.com/Orbdiff/PFTrace/releases/latest/download/PFTrace.exe'], fileName: 'PFTrace.exe' },
    { name: 'User Assist View', desc: { ru: 'Парсинг артефакта UserAssist', en: 'UserAssist artifact parser' }, category: 'orbdiff', links: ['https://github.com/Orbdiff/UserAssistView/releases/latest/download/UserAssistView.exe'], fileName: 'UserAssistView.exe' },
    { name: 'BAM Reveal', desc: { ru: 'Парсинг BAM', en: 'BAM artifact parser' }, category: 'orbdiff', links: ['https://github.com/Orbdiff/BAMReveal/releases/latest/download/BAMReveal.exe'], fileName: 'BAMReveal.exe' },
    { name: 'InjGen', desc: { ru: 'Обнаружение JNI/JVMTI инжектов', en: 'JNI/JVMTI injection detection' }, category: 'orbdiff', links: ['https://github.com/Orbdiff/InjGen/releases/latest/download/InjGen.exe'], fileName: 'InjGen.exe' },
    { name: 'Check Deleted USN', desc: { ru: 'Сравнивает отметку USN с временем загрузки', en: 'Compares USN timestamp vs boot time' }, category: 'orbdiff', links: ['https://github.com/Orbdiff/CheckDeletedUSN/releases/latest/download/CheckDeletedUSN.exe'], fileName: 'CheckDeletedUSN.exe' },
    { name: 'JAR Parser', desc: { ru: 'Парсит JAR prefetch, DcomLaunch строки', en: 'Parses JAR prefetch, DcomLaunch strings' }, category: 'orbdiff', links: ['https://github.com/Orbdiff/JARParser/releases/latest/download/JARParser.exe'], fileName: 'JARParser.exe' },
    { name: 'Strings Parser', desc: { ru: 'Сканер строк + YARA', en: 'Strings + YARA scanner' }, category: 'orbdiff', links: ['https://github.com/Orbdiff/StringsParser/releases/download/v1.2/stringsparser1.2b.exe'], fileName: 'stringsparser1.2b.exe' },
    { name: 'PrefetchView++', desc: { ru: 'Парсит и анализирует Prefetch', en: 'Parses and analyzes Prefetch.' }, category: 'orbdiff', links: ['https://github.com/Orbdiff/PrefetchView/releases/download/v1.6.8/pv++.exe'], fileName: 'pv++.exe' },
    { name: 'MFTParser', desc: { ru: 'Парсит MFT', en: 'MFT parser' }, category: 'orbdiff', links: ['https://github.com/Orbdiff/MFTParser/releases/download/v0.1/mftparser.exe'], fileName: 'mftparser.exe' },
    { name: 'Activities Cache Parser', desc: { ru: 'Получает выполнение файлов из activitiescache.db', en: 'Gets file execution from activitiescache.db' }, category: 'spokwn', links: ['https://github.com/spokwn/ActivitiesCache-execution/releases/download/v0.6.5/ActivitiesCacheParser.exe'], fileName: 'ActivitiesCacheParser.exe' },
    { name: 'BAM Parser', desc: { ru: 'Парсинг BAM', en: 'BAM artifact parser' }, category: 'spokwn', links: ['https://github.com/spokwn/BAM-parser/releases/download/v1.2.9/BAMParser.exe'], fileName: 'BAMParser.exe' },
    { name: 'Bam Deleted Keys', desc: { ru: 'Собирает удалённые ключи BAM', en: 'Collects deleted BAM keys' }, category: 'spokwn', links: ['https://github.com/spokwn/BamDeletedKeys/releases/download/v1.0/BamDeletedKeys.exe'], fileName: 'BamDeletedKeys.exe' },
    { name: 'Journal Trace', desc: { ru: 'Парсит записи NTFS журнала', en: 'Parses NTFS journal entries' }, category: 'spokwn', links: ['https://github.com/spokwn/JournalTrace/releases/download/1.2/JournalTrace.exe'], fileName: 'JournalTrace.exe' },
    { name: 'Espouken Tool', desc: { ru: 'Набор различных инструментов', en: 'Various tools collection' }, category: 'spokwn', links: ['https://github.com/spokwn/Tool/releases/download/v1.1.3/espouken.exe'], fileName: 'espouken.exe' },
    { name: 'Process Parser', desc: { ru: 'Парсинг процессов через xxstrings', en: 'Process parsing via xxstrings' }, category: 'spokwn', links: ['https://github.com/spokwn/process-parser/releases/download/v0.5.5/ProcessParser.exe'], fileName: 'ProcessParser.exe' },
    { name: 'Paths Parser', desc: { ru: 'Парсинг информации о путях из .txt', en: 'Path information parser from .txt' }, category: 'spokwn', links: ['https://github.com/spokwn/PathsParser/releases/download/v1.2/PathsParser.exe'], fileName: 'PathsParser.exe' },
    { name: 'KernelLiveDump', desc: { ru: 'Анализатор оперативной памяти ядра', en: 'Kernel memory analyzer' }, category: 'spokwn', links: ['https://github.com/spokwn/KernelLiveDumpTool/releases/download/v1.1/KernelLiveDumpTool.exe'], fileName: 'KernelLiveDumpTool.exe' },
    { name: 'Amcache Parser++', desc: { ru: 'Парсер Amcache с YARA + VirusTotal', en: 'Amcache parser with YARA + VirusTotal' }, category: 'detectac', links: ['https://github.com/detect-ac/Detect.ac-Free-Tools/releases/download/FreeTools/AmcacheParser++.exe'], fileName: 'AmcacheParser++.exe' },
    { name: 'Autoruns++', desc: { ru: 'Альтернатива Autoruns с USN мониторингом', en: 'Autoruns alternative with USN monitoring' }, category: 'detectac', links: ['https://github.com/detect-ac/Detect.ac-Free-Tools/releases/download/FreeTools/Autoruns++.exe'], fileName: 'Autoruns++.exe' },
    { name: 'Bam Parser++', desc: { ru: 'BAM с YARA и обнаружением изменений', en: 'BAM with YARA and tamper detection' }, category: 'detectac', links: ['https://github.com/detect-ac/Detect.ac-Free-Tools/releases/download/FreeTools/BamParser++.exe'], fileName: 'BamParser++.exe' },
    { name: 'Journal Trace++', desc: { ru: 'Анализ USN Journal с обнаружением обходов', en: 'USN Journal analysis with bypass detection' }, category: 'detectac', links: ['https://github.com/detect-ac/Detect.ac-Free-Tools/releases/download/FreeTools/JournalTrace++.exe'], fileName: 'JournalTrace++.exe' },
    { name: 'Kernel Live Dump++', desc: { ru: 'Дамп ядра и пользовательского режима', en: 'Kernel and user-mode RAM dump' }, category: 'detectac', links: ['https://github.com/detect-ac/Detect.ac-Free-Tools/releases/download/FreeTools/KernelLiveDump++.exe'], fileName: 'KernelLiveDump++.exe' },
    { name: 'MFT Explorer++', desc: { ru: 'Просмотр $MFT с идентификацией ADS', en: '$MFT view with ADS identification' }, category: 'detectac', links: ['https://github.com/detect-ac/Detect.ac-Free-Tools/releases/download/FreeTools/MFTExplorer++.exe'], fileName: 'MFTExplorer++.exe' },
    { name: 'Paths Parser++', desc: { ru: 'Парсер путей с GUI и YARA', en: 'Path parser GUI with YARA support' }, category: 'detectac', links: ['https://github.com/detect-ac/Detect.ac-Free-Tools/releases/download/FreeTools/PathsParser++.exe'], fileName: 'PathsParser++.exe' },
    { name: 'PowerShell Parser++', desc: { ru: 'Сбор истории PowerShell', en: 'PowerShell history scraping' }, category: 'detectac', links: ['https://github.com/detect-ac/Detect.ac-Free-Tools/releases/download/FreeTools/PowerShellParser++.exe'], fileName: 'PowerShellParser++.exe' },
    { name: 'SRUM Explorer++', desc: { ru: 'Сопоставление путей и сервисов из SRUM', en: 'Path and service mapping from SRUM' }, category: 'detectac', links: ['https://github.com/detect-ac/Detect.ac-Free-Tools/releases/download/FreeTools/SRUMExplorer++.exe'], fileName: 'SRUMExplorer++.exe' },
    { name: 'String Explorer++', desc: { ru: 'Навигация по строковым данным с энтропией', en: 'String data navigation with entropy' }, category: 'detectac', links: ['https://github.com/detect-ac/Detect.ac-Free-Tools/releases/download/FreeTools/StringExplorer++.exe'], fileName: 'StringExplorer++.exe' },
    { name: 'USB Deview++', desc: { ru: 'Журналы USB устройств с DeviceHunt', en: 'USB device logs with DeviceHunt' }, category: 'detectac', links: ['https://github.com/detect-ac/Detect.ac-Free-Tools/releases/download/FreeTools/USBDeview++.exe'], fileName: 'USBDeview++.exe' },
    { name: 'Win Prefetch View++', desc: { ru: 'WinPrefetchView с YARA правилами', en: 'WinPrefetchView with YARA rules' }, category: 'detectac', links: ['https://github.com/detect-ac/Detect.ac-Free-Tools/releases/download/FreeTools/WinPrefetchView++.exe'], fileName: 'WinPrefetchView++.exe' },
    { name: 'Full Event Log View', desc: { ru: 'Просмотр журналов событий Windows', en: 'Windows event log viewer' }, category: 'nirsoft', links: ['https://www.nirsoft.net/utils/fulleventlogview-x64.zip'], fileName: 'fulleventlogview-x64.zip' },
    { name: 'Network Usage View', desc: { ru: 'Мониторинг использования сети', en: 'Network usage monitor' }, category: 'nirsoft', links: ['https://www.nirsoft.net/utils/networkusageview-x64.zip'], fileName: 'networkusageview-x64.zip' },
    { name: 'Browser Downloads View', desc: { ru: 'История загрузок браузера', en: 'Browser download history viewer' }, category: 'nirsoft', links: ['https://www.nirsoft.net/utils/browserdownloadsview-x64.zip'], fileName: 'browserdownloadsview-x64.zip' },
    { name: 'Alternate Stream View', desc: { ru: 'Просмотр NTFS альтернативных потоков', en: 'NTFS alternate data streams viewer' }, category: 'nirsoft', links: ['https://www.nirsoft.net/utils/alternatestreamview-x64.zip'], fileName: 'alternatestreamview-x64.zip' },
    { name: 'USB Deview', desc: { ru: 'Управление USB устройствами', en: 'USB device manager' }, category: 'nirsoft', links: ['https://www.nirsoft.net/utils/usbdeview-x64.zip'], fileName: 'usbdeview-x64.zip' },
    { name: 'Open Save Files View', desc: { ru: 'История диалогов Open/Save', en: 'Open/Save dialog history viewer' }, category: 'nirsoft', links: ['https://www.nirsoft.net/utils/opensavefilesview-x64.zip'], fileName: 'opensavefilesview-x64.zip' },
    { name: 'Executed Programs List', desc: { ru: 'Список выполненных программ', en: 'Executed programs list viewer' }, category: 'nirsoft', links: ['https://www.nirsoft.net/utils/executedprogramslist.zip'], fileName: 'executedprogramslist.zip' },
    { name: 'Task Scheduler View', desc: { ru: 'Просмотр заданий планировщика', en: 'Scheduled tasks viewer' }, category: 'nirsoft', links: ['https://www.nirsoft.net/utils/taskschedulerview-x64.zip'], fileName: 'taskschedulerview-x64.zip' },
    { name: 'Jump Lists View', desc: { ru: 'Просмотр Jump Lists Windows', en: 'Windows Jump Lists viewer' }, category: 'nirsoft', links: ['https://www.nirsoft.net/utils/jumplistsview.zip'], fileName: 'jumplistsview.zip' },
    { name: 'Win Prefetch View', desc: { ru: 'Просмотр Prefetch файлов Windows', en: 'Windows Prefetch files viewer' }, category: 'nirsoft', links: ['https://www.nirsoft.net/utils/winprefetchview-x64.zip'], fileName: 'winprefetchview-x64.zip' },
    { name: 'Reg Scanner', desc: { ru: 'Расширенный сканер реестра', en: 'Advanced Registry scanner' }, category: 'nirsoft', links: ['https://www.nirsoft.net/utils/regscanner-x64.zip'], fileName: 'regscanner-x64.zip' },
    { name: 'ShellBags View', desc: { ru: 'Просмотр записей ShellBags', en: 'ShellBags entries viewer' }, category: 'nirsoft', links: ['https://www.nirsoft.net/utils/shellbagsview.zip'], fileName: 'shellbagsview.zip' },
    { name: 'FileAccessErrorView', desc: { ru: 'Просмотр ошибок доступа к файлам', en: 'File access error viewer' }, category: 'nirsoft', links: ['https://www.nirsoft.net/utils/fileaccesserrorview-x64.zip'], fileName: 'fileaccesserrorview-x64.zip' },
    { name: 'LastActivityView', desc: { ru: 'Просмотр последней активности системы', en: 'Last activity viewer' }, category: 'nirsoft', links: ['https://www.nirsoft.net/utils/lastactivityview.zip'], fileName: 'lastactivityview-x64.zip' },
    { name: 'RecentFilesView', desc: { ru: 'Просмотр недавних файлов', en: 'Recent files viewer' }, category: 'nirsoft', links: ['https://www.nirsoft.net/utils/recentfilesview.zip'], fileName: 'recentfilesview-x64.zip' },
    { name: 'UserAssistView', desc: { ru: 'Просмотр UserAssist записей', en: 'UserAssist viewer' }, category: 'nirsoft', links: ['https://www.nirsoft.net/utils/userassistview.zip'], fileName: 'userassistview-x64.zip' },
    { name: 'WinDefLogView', desc: { ru: 'Просмотр логов Windows Defender', en: 'Windows Defender log viewer' }, category: 'nirsoft', links: ['https://www.nirsoft.net/utils/windeflogview.zip'], fileName: 'windeflogview-x64.zip' },
    { name: 'BrowserHistoryView', desc: { ru: 'Просмотр истории браузеров', en: 'Browser history viewer' }, category: 'nirsoft', links: ['https://www.nirsoft.net/utils/browsinghistoryview-x64.zip'], fileName: 'browserhistoryview-x64.zip' },
    { name: 'USBDriveLog', desc: { ru: 'Логи USB накопителей', en: 'USB drive log' }, category: 'nirsoft', links: ['https://www.nirsoft.net/utils/usbdrivelog.zip'], fileName: 'usbdrivelog-x64.zip' },
    { name: 'SpecialFoldersView', desc: { ru: 'Просмотр специальных папок', en: 'Special folders viewer' }, category: 'nirsoft', links: ['https://www.nirsoft.net/utils/specialfoldersview-x64.zip'], fileName: 'specialfoldersview-x64.zip' },
    { name: 'LoadedDllsView', desc: { ru: 'Просмотр загруженных DLL', en: 'Loaded DLLs viewer' }, category: 'nirsoft', links: ['https://www.nirsoft.net/utils/loadeddllsview-x64.zip'], fileName: 'loadeddllsview-x64.zip' },
    { name: 'RegistryChangesView', desc: { ru: 'Просмотр изменений реестра', en: 'Registry changes viewer' }, category: 'nirsoft', links: ['https://www.nirsoft.net/utils/registrychangesview-x64.zip'], fileName: 'registrychangesview-x64.zip' },
    { name: 'BlueScreenView', desc: { ru: 'Просмотр синих экранов смерти', en: 'Blue screen viewer' }, category: 'nirsoft', links: ['https://www.nirsoft.net/utils/bluescreenview-x64.zip'], fileName: 'bluescreenview-x64.zip' },
    { name: 'AppCompatibilityView', desc: { ru: 'Просмотр совместимости приложений', en: 'App compatibility viewer' }, category: 'nirsoft', links: ['https://www.nirsoft.net/utils/appcompatibilityview-x64.zip'], fileName: 'appcompatibilityview-x64.zip' },
    { name: 'DriverView', desc: { ru: 'Просмотр установленных драйверов', en: 'Driver viewer' }, category: 'nirsoft', links: ['https://www.nirsoft.net/utils/driverview-x64.zip'], fileName: 'driverview-x64.zip' },
    { name: 'DriveLetterView', desc: { ru: 'Просмотр букв дисков', en: 'Drive letter viewer' }, category: 'nirsoft', links: ['https://www.nirsoft.net/utils/driveletterview-x64.zip'], fileName: 'driveletterview-x64.zip' },
    { name: 'AppAudioConfig', desc: { ru: 'Конфигурация аудио приложений', en: 'App audio configuration' }, category: 'nirsoft', links: ['https://www.nirsoft.net/utils/appaudioconfig-x64.zip'], fileName: 'appaudioconfig-x64.zip' },
    { name: 'TaskSchedulerView', desc: { ru: 'Просмотр заданий планировщика', en: 'Task scheduler viewer' }, category: 'nirsoft', links: ['https://www.nirsoft.net/utils/taskschedulerview-x64.zip'], fileName: 'taskschedulerview-x64.zip' },
    { name: 'PreviousFilesRecovery', desc: { ru: 'Восстановление предыдущих версий файлов', en: 'Previous files recovery' }, category: 'nirsoft', links: ['https://www.nirsoft.net/utils/previousfilesrecovery-x64.zip'], fileName: 'previousfilesrecovery-x64.zip' },
    { name: 'Amcache Parser (EZ)', desc: { ru: 'Парсинг Amcache.hve', en: 'Amcache.hve parser' }, category: 'ericzimmerman', links: ['https://download.ericzimmermanstools.com/net9/AmcacheParser.zip'], fileName: 'AmcacheParser.zip' },
    { name: 'bstrings', desc: { ru: 'Извлечение строк', en: 'String extractor' }, category: 'ericzimmerman', links: ['https://download.ericzimmermanstools.com/net9/bstrings.zip'], fileName: 'bstrings.zip' },
    { name: 'EvtxECmd', desc: { ru: 'Парсер журналов событий', en: 'Event log parser' }, category: 'ericzimmerman', links: ['https://download.ericzimmermanstools.com/net9/EvtxECmd.zip'], fileName: 'EvtxECmd.zip' },
    { name: 'Jump List Explorer', desc: { ru: 'Просмотр Jump Lists', en: 'Jump List explorer' }, category: 'ericzimmerman', links: ['https://download.ericzimmermanstools.com/net9/JumpListExplorer.zip'], fileName: 'JumpListExplorer.zip' },
    { name: 'JLECmd', desc: { ru: 'Парсинг Jump List из командной строки', en: 'Jump List parser from command line' }, category: 'ericzimmerman', links: ['https://download.ericzimmermanstools.com/net9/JLECmd.zip'], fileName: 'JLECmd.zip' },
    { name: 'MFTECmd', desc: { ru: 'Парсер MFT', en: 'MFT parser' }, category: 'ericzimmerman', links: ['https://download.ericzimmermanstools.com/net9/MFTECmd.zip'], fileName: 'MFTECmd.zip' },
    { name: 'PECmd', desc: { ru: 'Парсер Prefetch', en: 'Prefetch parser' }, category: 'ericzimmerman', links: ['https://download.ericzimmermanstools.com/net9/PECmd.zip'], fileName: 'PECmd.zip' },
    { name: 'Registry Explorer', desc: { ru: 'Просмотр реестра', en: 'Registry viewer' }, category: 'ericzimmerman', links: ['https://download.ericzimmermanstools.com/net9/RegistryExplorer.zip'], fileName: 'RegistryExplorer.zip' },
    { name: 'ShellBags Explorer', desc: { ru: 'Просмотр ShellBags', en: 'ShellBags viewer' }, category: 'ericzimmerman', links: ['https://download.ericzimmermanstools.com/net9/ShellBagsExplorer.zip'], fileName: 'ShellBagsExplorer.zip' },
    { name: 'SrumECmd', desc: { ru: 'Парсер SRUM', en: 'SRUM parser' }, category: 'ericzimmerman', links: ['https://download.ericzimmermanstools.com/net9/SrumECmd.zip'], fileName: 'SrumECmd.zip' },
    { name: 'Timeline Explorer', desc: { ru: 'Просмотр временной шкалы', en: 'Timeline explorer' }, category: 'ericzimmerman', links: ['https://download.ericzimmermanstools.com/net9/TimelineExplorer.zip'], fileName: 'TimelineExplorer.zip' },
    { name: 'Jarabel', desc: { ru: 'Поиск всех .jar файлов', en: 'Find all .jar files' }, category: 'others', links: ['https://github.com/nay-cat/Jarabel/releases/download/light/Jarabel.Light.exe'], fileName: 'Jarabel.Light.exe' },
    { name: 'VM Aware', desc: { ru: 'Продвинутая библиотека обнаружения VM', en: 'Advanced VM detection library' }, category: 'others', links: ['https://github.com/NotRequiem/VMAware/releases/download/v2.8.0/vmaware.exe'], fileName: 'vmaware.exe' },
    { name: 'NTFS Parser', desc: { ru: 'Инструмент для NTFS', en: 'NTFS forensics tool' }, category: 'others', links: ['https://github.com/thewhiteninja/ntfstool/releases/download/v1.7/ntfstool.x64.exe'], fileName: 'ntfstool.x64.exe' },
    { name: 'Hayabusa', desc: { ru: 'Генератор временной шкалы', en: 'Timeline generator' }, category: 'others', links: ['https://github.com/Yamato-Security/hayabusa/releases/download/v3.10.0/hayabusa-3.10.0-all-platforms.zip'], fileName: 'hayabusa-3.10.0-all-platforms.zip' },
    { name: 'Everything', desc: { ru: 'Мгновенный поиск файлов', en: 'Instant file search' }, category: 'others', links: ['https://www.voidtools.com/Everything-1.4.1.1032.x64-Setup.exe'], fileName: 'Everything-1.4.1.1032.x64-Setup.exe' },
    { name: 'HxD', desc: { ru: 'Hex редактор', en: 'Hex editor' }, category: 'others', links: ['https://mh-nexus.de/downloads/HxDSetup.zip'], fileName: 'HxDSetup.zip' },
    { name: 'DIE Engine', desc: { ru: 'Определяет тип файла и упаковщик', en: 'File type and packer detector' }, category: 'others', links: ['https://github.com/horsicq/DIE-engine/releases'], fileName: 'DIE-engine' },
    { name: 'P1AE Javaw', desc: { ru: 'Сканер Javaw', en: 'Javaw scanner' }, category: 'others', links: ['https://github.com/p1aegg/javaw/releases/download/v1.9/P1AE.Javaw.exe'], fileName: 'P1AE.Javaw.exe' },
    { name: 'Macro Scanner', desc: { ru: 'Сканер макросов', en: 'Macro scanner' }, category: 'others', links: ['https://github.com/Lafferrr/MacroScanner/releases/download/MS/MacroScanner.exe'], fileName: 'MacroScanner.exe' },
    { name: 'String Checker', desc: { ru: 'Строковый чекер', en: 'String checker' }, category: 'others', links: ['https://github.com/Lafferrr/SSTools/raw/refs/heads/main/SSTools/Strings/LaffersStringsChecker.exe'], fileName: 'LaffersStringsChecker.exe' },
    { name: 'Java Library Analyzer', desc: { ru: 'Анализатор Java библиотек', en: 'Java library analyzer' }, category: 'others', links: ['https://github.com/Lafferrr/SSTools/raw/refs/heads/main/SSTools/JavaLibraryAnalyzer/JavaLibraryAnalyzer.exe'], fileName: 'JavaLibraryAnalyzer.exe' },
    { name: 'PJ Cheat Scanner Lite', desc: { ru: 'Строковый чекер', en: 'String checker' }, category: 'others', links: ['https://github.com/gorbgallin/Pj-sCheatScannerLite/releases/download/1.1/PjCheatScannerLite.exe'], fileName: 'PjCheatScannerLite.exe' },
    { name: 'WinLiveInfo', desc: { ru: 'Анализ системы и просмотр логов загрузки', en: 'System analyze and boot log viewer' }, category: 'others', links: ['https://github.com/kacos2000/Win10LiveInfo/releases/download/v.1.0.23.0/WinLiveInfo.exe'], fileName: 'WinLiveInfo.exe' },
    { name: 'DiskDrill', desc: { ru: 'Мощный инструмент для восстановления данных', en: 'Powerful data recovery tool' }, category: 'others', links: ['https://www.cleverfiles.com/disk-drill-windows.html'], fileName: 'DiskDrillSetup.exe' },
    { name: 'FTK Imager', desc: { ru: 'Создание дампов памяти и просмотр образов дисков', en: 'Memory dumping and disk image viewer' }, category: 'others', links: ['https://www.exterro.com/ftk-imager'], fileName: 'FTKImager.exe' },
    { name: 'Bytecode Viewer', desc: { ru: 'Просмотр байт кода Java', en: 'Java bytecode viewer' }, category: 'decompilers', links: ['https://github.com/Konloch/bytecode-viewer/releases'], fileName: 'Bytecode-Viewer-2.13.1.jar' },
    { name: 'JBytedit', desc: { ru: 'Редактор байт кода Java', en: 'Java bytecode editor' }, category: 'decompilers', links: ['https://github.com/BytecodeDL/JBytedit/releases'], fileName: 'JBytedit-v0.3.1.jar' },
    { name: 'JD-GUI', desc: { ru: 'Классический декомпилятор Java', en: 'Classic Java decompiler with GUI' }, category: 'decompilers', links: ['https://github.com/java-decompiler/jd-gui/releases'], fileName: 'jd-gui-1.6.6.jar' },
    { name: 'Luyten', desc: { ru: 'Декомпилятор Java на основе Procyon', en: 'Java GUI decompiler based on Procyon' }, category: 'decompilers', links: ['https://github.com/deathmarine/Luyten/releases/download/v0.5.4_Rebuilt_with_Latest_depenencies/luyten-0.5.4.exe'], fileName: 'luyten-0.5.4.exe' },
    { name: 'Recaf', desc: { ru: 'Редактор байт кода и декомпилятор Java', en: 'Powerful Java bytecode editor and decompiler' }, category: 'decompilers', links: ['https://github.com/Col-E/Recaf/releases'], fileName: 'recaf-4x-alpha-win-86x64.jar' },
    { name: 'JournalTool', desc: { ru: 'Анализ NTFS USN Journal.', en: 'NTFS USN Journal analysis.' }, category: 'echo', links: ['https://github.com/ssdownloader/journaltool'], fileName: 'JournalTool' },
    { name: 'Echo BAM', desc: { ru: 'Анализ артефакта BAM.', en: 'BAM artifact analysis.' }, category: 'echo', links: ['https://github.com/ssdownloader/echobam'], fileName: 'Echo BAM' },
    { name: 'Echo UserAssist', desc: { ru: 'Анализ артефакта UserAssist.', en: 'UserAssist artifact analysis.' }, category: 'echo', links: ['https://github.com/ssdownloader/echouserassist'], fileName: 'Echo UserAssist' }
];

const scriptActions = [
    { name: 'Running Processes', desc: { ru: 'Список всех запущенных процессов', en: 'List of all running processes' }, category: 'scripts', command: 'Get-Process | Sort-Object CPU -Descending | Format-Table Name,ID,CPU,WorkingSet -AutoSize' },
    { name: 'Zeezy Services', desc: { ru: 'Запускает чекинг служб от zeezyexe', en: 'Runs zeezyexe services checker' }, category: 'scripts', command: 'Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass; Invoke-Expression (Invoke-RestMethod \'https://raw.githubusercontent.com/zeezyexe/services-checker/refs/heads/main/zeezyservices.psl\')' },
    { name: 'Doomsday Finder', desc: { ru: 'Запускает DoomsDayDetector от zedoonvm1', en: 'Runs zedoonvm1 DoomsDayDetector' }, category: 'scripts', command: 'Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass; Invoke-Expression (Invoke-RestMethod \'https://raw.githubusercontent.com/zedoonvm1/powershell-scripts/refs/heads/main/DoomsDayDetector.ps1\')' },
    { name: 'P1ae\'s Mod Analyzer', desc: { ru: 'Запускает мод анализатор от p1aegg', en: 'Runs p1aegg mod analyzer' }, category: 'scripts', command: 'Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass; Invoke-Expression (Invoke-RestMethod \'https://raw.githubusercontent.com/p1aegg/powershell/refs/heads/main/modanalyzer.ps1\')' },
    { name: 'Macro Scanner', desc: { ru: 'Сканирование макросов мыши от zeezy', en: 'Mouse macro scanning (zeezy)' }, category: 'scripts', command: 'Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass; Invoke-Expression (Invoke-RestMethod \'https://raw.githubusercontent.com/zeezyexe/macro-scanner/refs/heads/main/catchmacro.ps1\')' },
    { name: 'ClassLoader Dump', desc: { ru: 'Дамп ClassLoader', en: 'ClassLoader data dump' }, category: 'scripts', command: 'Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass; Invoke-Expression (Invoke-RestMethod \'https://raw.githubusercontent.com/p1aegg/powershell/refs/heads/main/ClassLoaderDump.ps1\')' },
    { name: 'Meow Mod Analyzer', desc: { ru: 'Запускает мод анализатор от MeowTonynoh', en: 'Runs MeowTonynoh mod analyzer' }, category: 'scripts', command: 'Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass; Invoke-Expression (Invoke-RestMethod \'https://raw.githubusercontent.com/MeowTonynoh/MeowModAnalyzer/main/MeowModAnalyzer.ps1\')' },
    { name: 'Prefetch Integrity Analyzer', desc: { ru: 'Анализ целостности Prefetch от RedLotus', en: 'Prefetch integrity analysis (RedLotus)' }, category: 'scripts', command: 'Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass; Invoke-Expression (Invoke-RestMethod \'https://raw.githubusercontent.com/bacanoicua/Screenshare/main/RedLotusPrefetchIntegrityAnalyzer.ps1\')' },
    { name: 'Lily Services', desc: { ru: 'Запускает чекинг служб от PraiseLily', en: 'Runs PraiseLily services checker' }, category: 'scripts', command: 'Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass; Invoke-Expression (Invoke-RestMethod \'https://raw.githubusercontent.com/Lafferrr/SSTools/refs/heads/main/LilysServices\')' },
    { name: 'DQRKIS Fucker', desc: { ru: 'Запускает чекер артефактов от DQRKIS', en: 'Runs DQRKIS artifact checker' }, category: 'scripts', command: 'Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass; Invoke-Expression (Invoke-RestMethod \'https://raw.githubusercontent.com/cheesecatlol/DQRKIS-FUCKER/refs/heads/main/DqrkisFucker.ps1\')' },
    { name: 'MacroDetector', desc: { ru: 'Обнаружение макросов и кликеров', en: 'Macro and clicker detection' }, category: 'scripts', command: 'Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass; Invoke-Expression (Invoke-RestMethod \'https://raw.githubusercontent.com/NiccBlahh/MacroDetector/refs/heads/main/MacroDetector.ps1\')' }
];

const credits = [
    { name: 'Montegs', role: { ru: 'Инструменты Montegs для анализа артефактов.', en: 'Montegs tools for artifact analysis.' }, source: 'github.com/softmethod' },
    { name: 'OrbDiff', role: { ru: 'Инструменты OrbDiff.', en: 'OrbDiff forensic tools.' }, source: 'github.com/Orbdiff' },
    { name: 'Spokwn', role: { ru: 'Инструменты Spokwn.', en: 'Spokwn forensic tools.' }, source: 'github.com/spokwn' },
    { name: 'DetectAC', role: { ru: 'Набор бесплатных инструментов DetectAC.', en: 'Free DetectAC tools suite.' }, source: 'detect.ac, github.com/detect-ac' },
    { name: 'NirSoft', role: { ru: 'Утилиты NirSoft.', en: 'NirSoft utilities.' }, source: 'nirsoft.net' },
    { name: 'Eric Zimmerman', role: { ru: 'Инструменты Eric Zimmerman.', en: 'Eric Zimmerman forensic tools.' }, source: 'ericzimmerman.github.io' }
];

let currentCategory = 'montegs';
let searchQuery = '';
let currentLang = 'ru';
let currentScriptCommand = '';

const categoryList = document.getElementById('categoryList');
const toolsGrid = document.getElementById('toolsGrid');
const categoryTitle = document.getElementById('categoryTitle');
const categoryDesc = document.getElementById('categoryDesc');
const categoryHeader = document.getElementById('categoryHeader');
const searchInput = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearchBtn');
const itemCount = document.getElementById('itemCount');
const langSlider = document.getElementById('langSlider');
const langRu = document.getElementById('langRu');
const langEn = document.getElementById('langEn');
const headerSubtitle = document.getElementById('headerSubtitle');
const categoriesTitle = document.getElementById('categoriesTitle');
const categoriesHint = document.getElementById('categoriesHint');
const themePicker = document.getElementById('themePicker');
const themeTrigger = document.getElementById('themeTrigger');
const themeGroups = document.getElementById('themeGroups');
const triggerDot = document.getElementById('triggerDot');
const triggerName = document.getElementById('triggerName');
const statusTheme = document.getElementById('statusTheme');
const statusLang = document.getElementById('statusLang');
const statusHint = document.getElementById('statusHint');
const scriptModal = document.getElementById('scriptModal');
const modalTitle = document.getElementById('modalTitle');
const modalSub = document.getElementById('modalSub');
const modalCommand = document.getElementById('modalCommand');
const copySuccess = document.getElementById('copySuccess');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const modalCopyBtn = document.getElementById('modalCopyBtn');

const translations = {
    ru: {
        title: 'InspectrGavrilov DownLoader', subtitle: 'Загрузчик инструментов', categories: 'Категории', categoriesHint: 'Выберите категорию',
        searchPlaceholder: 'Ввод...', statusHint: 'Двойной клик здесь — авторы и источники',
        groupDark: 'Тёмные', groupLight: 'Светлые',
        emptySearch: 'По запросу "{query}" ничего не найдено.', emptyCategory: 'В этой категории нет инструментов.',
        searchResults: 'Результаты поиска', searchDesc: 'Найдено совпадений по запросу "{query}": {count}',
        searchHeader: 'Поиск сканирует названия, описания, категории и источники.',
        credits: 'Авторы и источники', items: 'инструментов',
        scriptCopied: 'Скопируйте скрипт и вставьте его в PowerShell', scriptTitle: 'Скрипт',
        copy: 'Копировать', close: 'Закрыть', copied: '✓ Скопировано!'
    },
    en: {
        title: 'InspectrGavrilov DownLoader', subtitle: 'Tool Downloader', categories: 'Categories', categoriesHint: 'Select a category',
        searchPlaceholder: 'Input...', statusHint: 'Double-click here for credits & sources',
        groupDark: 'Dark', groupLight: 'Light',
        emptySearch: 'No tools matched "{query}".', emptyCategory: 'No items in this category.',
        searchResults: 'Search Results', searchDesc: 'Live matches for "{query}": {count}',
        searchHeader: 'Search scans tool names, descriptions, categories, and sources.',
        credits: 'Credits & Sources', items: 'items',
        scriptCopied: 'Script copied. Paste it into PowerShell', scriptTitle: 'Script',
        copy: 'Copy', close: 'Close', copied: '✓ Copied!'
    }
};

function getLang() { return translations[currentLang] || translations.ru; }


function themeName(theme) { return theme.name[currentLang] || theme.name.ru; }

function applyTheme(key, persist) {
    const theme = themeList.find(t => t.key === key) || themeList[0];
    themeState.key = theme.key;
    themeState.particle = theme.particle;
    document.documentElement.setAttribute('data-theme', theme.key);
    if (persist !== false) {
        try { localStorage.setItem('montegs.theme', theme.key); } catch (e) { /* storage unavailable */ }
    }
    triggerDot.style.setProperty('background', theme.color);
    triggerName.textContent = themeName(theme);
    statusTheme.textContent = themeName(theme);
    renderThemePanel();
}

function renderThemePanel() {
    const lang = getLang();
    themeGroups.innerHTML = '';

    [['dark', lang.groupDark], ['light', lang.groupLight]].forEach(([mode, title]) => {
        const themes = themeList.filter(t => t.mode === mode);
        if (!themes.length) return;

        const group = document.createElement('div');
        group.className = 'theme-group';

        const heading = document.createElement('div');
        heading.className = 'theme-group-title';
        heading.textContent = title;
        group.appendChild(heading);

        const grid = document.createElement('div');
        grid.className = 'theme-grid';

        themes.forEach(theme => {
            const item = document.createElement('button');
            item.type = 'button';
            item.className = 'theme-item' + (theme.key === themeState.key ? ' active' : '');
            item.style.setProperty('--swatch', theme.color);
            item.setAttribute('aria-pressed', theme.key === themeState.key ? 'true' : 'false');
            item.innerHTML = `
                <span class="dot"></span>
                <span class="label">${themeName(theme)}</span>
                <svg class="tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 13 4 4L19 7"/></svg>
            `;
            item.addEventListener('click', () => {
                applyTheme(theme.key);
                closeThemePanel();
            });
            grid.appendChild(item);
        });

        group.appendChild(grid);
        themeGroups.appendChild(group);
    });
}

function toggleThemePanel() {
    if (themePicker.classList.contains('open')) closeThemePanel();
    else {
        themePicker.classList.add('open');
        themeTrigger.setAttribute('aria-expanded', 'true');
    }
}

function closeThemePanel() {
    themePicker.classList.remove('open');
    themeTrigger.setAttribute('aria-expanded', 'false');
}

themeTrigger.addEventListener('click', (e) => { e.stopPropagation(); toggleThemePanel(); });
document.addEventListener('click', (e) => {
    if (themePicker.classList.contains('open') && !themePicker.contains(e.target)) closeThemePanel();
});

let measureCtx = null;
const widthCache = {};

function labelWidth(text) {
    const cacheKey = currentLang + '|' + text;
    if (widthCache[cacheKey] != null) return widthCache[cacheKey];
    if (!measureCtx) measureCtx = document.createElement('canvas').getContext('2d');
    measureCtx.font = '500 14px "Inter", system-ui, sans-serif';
    const width = measureCtx.measureText(text).width;
    widthCache[cacheKey] = width;
    return width;
}

function getOrderedCategories() {
    return categories
        .map(cat => ({ cat, width: labelWidth(cat.label[currentLang] || cat.label.ru) }))
        .sort((a, b) => (b.width - a.width) || (a.cat.label.ru < b.cat.label.ru ? -1 : 1))
        .map(entry => entry.cat);
}


function toggleLang() {
    currentLang = currentLang === 'ru' ? 'en' : 'ru';
    langSlider.className = 'lang-slider ' + (currentLang === 'en' ? 'en' : 'ru');
    langRu.classList.toggle('active', currentLang === 'ru');
    langEn.classList.toggle('active', currentLang === 'en');
    const lang = getLang();
    headerSubtitle.textContent = lang.subtitle;
    categoriesTitle.textContent = lang.categories;
    categoriesHint.textContent = lang.categoriesHint;
    searchInput.placeholder = lang.searchPlaceholder;
    statusHint.textContent = lang.statusHint;
    statusLang.textContent = currentLang.toUpperCase();
    triggerName.textContent = themeName(themeList.find(t => t.key === themeState.key) || themeList[0]);
    renderThemePanel();
    renderAll();
}

function updateModalLang() {
    const lang = getLang();
    modalCloseBtn.textContent = lang.close;
    modalCopyBtn.textContent = lang.copy;
}


function getSearchItems(query) {
    const q = query.toLowerCase().trim();
    if (!q) return [];
    const all = [...allTools, ...scriptActions];
    return all.filter(item => {
        const name = (item.name || '').toLowerCase();
        const desc = (typeof item.desc === 'object') ? (item.desc[currentLang] || item.desc.ru || '').toLowerCase() : (item.desc || '').toLowerCase();
        const cat = (item.category || '').toLowerCase();
        const catLabel = categories.find(c => c.key === cat)?.label?.[currentLang]?.toLowerCase() || '';
        const combined = name + ' ' + desc + ' ' + cat + ' ' + catLabel;
        const terms = q.split(/\s+/);
        return terms.every(term => combined.includes(term));
    });
}

function getDisplayItems() {
    if (searchQuery.trim()) return getSearchItems(searchQuery);
    if (currentCategory === 'scripts') return scriptActions;
    if (currentCategory === 'credits') return credits;
    return allTools.filter(t => t.category === currentCategory);
}

function getCategoryCount(key) {
    if (key === 'scripts') return scriptActions.length;
    if (key === 'credits') return credits.length;
    return allTools.filter(t => t.category === key).length;
}

function updateItemCount() {
    const items = getDisplayItems();
    const lang = getLang();
    itemCount.textContent = `${items.length} ${lang.items}`;
}

function getLocalizedText(obj) {
    if (typeof obj === 'string') return obj;
    if (obj && typeof obj === 'object') return obj[currentLang] || obj.ru || 'No description';
    return 'No description';
}


function openModal(name, command) {
    const lang = getLang();
    modalTitle.textContent = lang.scriptTitle + ': ' + name;
    modalSub.textContent = lang.scriptCopied;
    modalCommand.textContent = command;
    currentScriptCommand = command;
    copySuccess.classList.remove('show');
    updateModalLang();
    scriptModal.classList.add('active');
}

function closeModal() { scriptModal.classList.remove('active'); }

function copyCommand() {
    const lang = getLang();
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(currentScriptCommand).then(() => {
            showCopied(lang.copied);
        }).catch(() => fallbackCopy(currentScriptCommand));
    } else fallbackCopy(currentScriptCommand);
}

function showCopied(text) {
    copySuccess.textContent = text;
    copySuccess.classList.add('show');
    setTimeout(() => copySuccess.classList.remove('show'), 3000);
}

function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
        document.execCommand('copy');
        showCopied(getLang().copied);
    } catch (e) { alert('Не удалось скопировать.'); }
    document.body.removeChild(textarea);
}

scriptModal.addEventListener('click', (e) => { if (e.target === scriptModal) closeModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && scriptModal.classList.contains('active')) closeModal(); });


function renderCategories() {
    categoryList.innerHTML = '';
    getOrderedCategories().forEach(cat => {
        const btn = document.createElement('button');
        btn.className = 'category-btn';
        btn.dataset.key = cat.key;
        const count = getCategoryCount(cat.key);
        const label = cat.label[currentLang] || cat.label.ru;
        btn.innerHTML = `${label} <span class="badge">${count}</span>`;
        btn.title = label;
        if (cat.key === currentCategory) btn.classList.add('active');
        btn.addEventListener('click', () => {
            currentCategory = cat.key;
            searchQuery = '';
            searchInput.value = '';
            clearSearchBtn.classList.remove('visible');
            renderAll();
        });
        categoryList.appendChild(btn);
    });
}

function renderTools() {
    toolsGrid.innerHTML = '';
    toolsGrid.classList.toggle('no-anim', !!searchQuery.trim());
    const items = getDisplayItems();
    const lang = getLang();

    if (items.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'empty-state';
        empty.innerHTML = `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>
            </svg>
            <span></span>
        `;
        empty.querySelector('span').textContent = searchQuery.trim() ? lang.emptySearch.replace('{query}', searchQuery) : lang.emptyCategory;
        toolsGrid.appendChild(empty);
        return;
    }

    if (!searchQuery.trim() && currentCategory === 'credits') {
        items.forEach((credit, i) => {
            const card = document.createElement('div');
            card.className = 'credit-card';
            card.style.setProperty('--d', Math.min(i, 12) * 26 + 'ms');
            card.innerHTML = `<div class="name">${credit.name}</div><div class="role">${getLocalizedText(credit.role)}</div><div class="source">${credit.source}</div>`;
            toolsGrid.appendChild(card);
        });
        return;
    }

    items.forEach((item, i) => {
        const card = document.createElement('div');
        card.className = 'tool-card';
        card.style.setProperty('--d', Math.min(i, 14) * 22 + 'ms');
        card.innerHTML = `
            <div class="name">${item.name}</div>
            <div class="desc">${getLocalizedText(item.desc)}</div>
            ${item.fileName ? `<div class="file-name">${item.fileName}</div>` : ''}
        `;

        card.addEventListener('click', () => {
            const isScript = scriptActions.includes(item);
            if (isScript) {
                if (item.command) openModal(item.name, item.command);
            } else if (item.links && item.links.length > 0) {
                window.open(item.links[0], '_blank');
            }
        });

        toolsGrid.appendChild(card);
    });
}

function renderAll() {
    const lang = getLang();
    const cat = categories.find(c => c.key === currentCategory);

    if (searchQuery.trim()) {
        const count = getDisplayItems().length;
        categoryTitle.textContent = lang.searchResults;
        categoryDesc.textContent = lang.searchDesc.replace('{query}', searchQuery).replace('{count}', count);
        categoryHeader.textContent = lang.searchHeader;
    } else if (cat) {
        categoryTitle.textContent = cat.label[currentLang] || cat.label.ru;
        categoryDesc.textContent = getLocalizedText(cat.desc);
        categoryHeader.textContent = cat.header[currentLang] || cat.header.ru;
    }

    updateItemCount();
    renderTools();
    renderCategories();
    updateModalLang();
}

function onSearch() {
    searchQuery = searchInput.value;
    clearSearchBtn.classList.toggle('visible', !!searchQuery);
    renderAll();
}

function clearSearch() {
    searchInput.value = '';
    searchQuery = '';
    clearSearchBtn.classList.remove('visible');
    renderAll();
    searchInput.focus();
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (themePicker.classList.contains('open')) { closeThemePanel(); return; }
        if (searchInput.value) { clearSearch(); e.preventDefault(); }
        return;
    }
    const typing = /^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName || '');
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInput.focus();
        searchInput.select();
    } else if (e.key === '/' && !typing) {
        e.preventDefault();
        searchInput.focus();
    }
});

document.querySelector('.status-bar')?.addEventListener('dblclick', () => {
    currentCategory = 'credits';
    searchQuery = '';
    searchInput.value = '';
    clearSearchBtn.classList.remove('visible');
    renderAll();
});


(function boot() {
    let saved = null;
    try { saved = localStorage.getItem('montegs.theme'); } catch (e) { /* storage unavailable */ }
    applyTheme(themeList.some(t => t.key === saved) ? saved : 'violet', false);

    statusHint.textContent = getLang().statusHint;
    statusLang.textContent = currentLang.toUpperCase();

    renderCategories();
    renderAll();


    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => { renderCategories(); });
    }
})();
