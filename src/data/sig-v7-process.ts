export interface FillingStep {
  id: string;
  num: string;
  x: number;
  y: number;
  title: { vi: string; en: string };
  stage: { vi: string; en: string };
  detail: { vi: string; en: string };
}

export interface CartonLayer {
  id: string;
  order: string;
  title: { vi: string; en: string };
  detail: { vi: string; en: string };
}

export interface WorkflowNode {
  id: string;
  step: string;
  actor: { vi: string; en: string };
  title: { vi: string; en: string };
  detail: { vi: string; en: string };
  loopNote?: { vi: string; en: string };
}

export const cartonLayers: CartonLayer[] = [
  {
    id: 'raw-board',
    order: '01',
    title: { vi: 'Bìa cứng nền (Raw board)', en: 'Raw board core' },
    detail: {
      vi: 'Tạo độ cứng vững và các cạnh gấp sắc nét giúp hộp giữ đúng hình dáng.',
      en: 'Provides structural rigidity and strong edges so the formed carton holds its shape.',
    },
  },
  {
    id: 'middle-pe',
    order: '02',
    title: { vi: 'Lớp phủ PE giữa (Middle PE)', en: 'Middle polyethylene coating' },
    detail: {
      vi: 'Lớp liên kết bám dính chặt lớp bìa giấy với màng chắn nhôm bên trong.',
      en: 'Tie layer bonding the structural raw board to the internal aluminium barrier.',
    },
  },
  {
    id: 'aluminium',
    order: '03',
    title: { vi: 'Màng nhôm siêu mỏng (Aluminium)', en: 'Ultra-thin aluminium barrier' },
    detail: {
      vi: 'Ngăn hoàn toàn ánh sáng, oxy và vi sinh xâm nhập bảo quản thực phẩm vô trùng.',
      en: 'Blocks light, oxygen, and external moisture to preserve aseptic shelf life.',
    },
  },
  {
    id: 'inner-pe',
    order: '04',
    title: { vi: 'Lớp PE trong cùng (Inner PE)', en: 'Inner polyethylene coating' },
    detail: {
      vi: 'Lớp tiếp xúc thực phẩm an toàn và tạo đường hàn nhiệt/siêu âm kín đáy và đỉnh.',
      en: 'Food-contact inner surface enabling hermetic bottom and ultrasonic top sealing.',
    },
  },
  {
    id: 'outer-pe-print',
    order: '05',
    title: { vi: 'PE ngoài & In ống đồng (Outer PE Print)', en: 'Outer PE & Rotogravure printing' },
    detail: {
      vi: 'Tráng PE ngoài bảo vệ ẩm, in ống đồng màu sắc rực rỡ trước khi bế nếp, gấp và hàn dọc.',
      en: 'Outer PE carries high-run rotogravure print prior to creasing, punching, and sleeve sealing.',
    },
  },
];

export const fillingSteps: FillingStep[] = [
  {
    id: 'magazine',
    num: '1',
    x: 24.5,
    y: 44.5,
    title: { vi: 'Khay nạp phôi (Magazine)', en: 'Magazine' },
    stage: { vi: 'Nạp phôi hộp', en: 'Infeed' },
    detail: {
      vi: 'Chứa các phôi hộp đã gấp hàn dọc (sleeves), được công nhân vận hành hoặc mô-đun CAM tự động nạp bổ sung.',
      en: 'Holds flat preformed carton sleeves and is refilled by the operator or optional CAM module.',
    },
  },
  {
    id: 'extraction',
    num: '2',
    x: 33.5,
    y: 52.0,
    title: { vi: 'Hút tách & Mở vuông phôi (Mandrel)', en: 'Sleeve extraction & opening' },
    stage: { vi: 'Định hình phôi', en: 'Forming' },
    detail: {
      vi: 'Đầu hút chân không tách từng phôi, mở vuông thành hình chữ nhật và đẩy lên trục định hình (mandrel) để gia công đáy.',
      en: 'Suction units extract individual sleeves, open them rectangularly, and push them onto a mandrel for bottom forming.',
    },
  },
  {
    id: 'bottom-activation',
    num: '3',
    x: 25.5,
    y: 65.5,
    title: { vi: 'Gia nhiệt đáy (Bottom activation)', en: 'Bottom activation' },
    stage: { vi: 'Gia nhiệt đáy', en: 'Bottom sealing' },
    detail: {
      vi: 'Khí nóng thổi tại hai trạm để làm mềm và kích hoạt lớp nhựa PE ở phần đáy hộp trước khi gấp.',
      en: 'Hot air heats two stations to activate the polyethylene areas of the sleeve bottom section.',
    },
  },
  {
    id: 'bottom-folding',
    num: '4',
    x: 28.0,
    y: 79.0,
    title: { vi: 'Gấp sơ bộ đáy (Bottom folding)', en: 'Bottom folding' },
    stage: { vi: 'Gấp đáy', en: 'Bottom sealing' },
    detail: {
      vi: 'Trong khi bánh quay mandrel chuyển phôi sang trạm ép, tay gấp ngang và dọc xoay để gấp sơ bộ các mép đáy.',
      en: 'While the mandrel wheel transports the sleeve, rotating lateral and longitudinal folders prefold the bottom.',
    },
  },
  {
    id: 'bottom-pressing',
    num: '5',
    x: 36.5,
    y: 76.5,
    title: { vi: 'Ép kín đáy lõm (Bottom pressing)', en: 'Bottom pressing station' },
    stage: { vi: 'Ép đáy', en: 'Bottom sealing' },
    detail: {
      vi: 'Khuôn ép đáy và đầu trục mandrel ép chặt tạo hình đáy lõm đặc trưng được cấp bằng sáng chế giúp hộp đứng vững.',
      en: 'Bottom press dies and mandrel face seal the patented concave bottom geometry for strong standing stability.',
    },
  },
  {
    id: 'aseptic-sterile',
    num: '6A',
    x: 48.5,
    y: 61.5,
    title: { vi: 'Tiệt trùng H2O2 (Sterilisation)', en: 'Aseptic sterilisation (H2O2)' },
    stage: { vi: 'Vùng vô trùng A', en: 'Aseptic Zone A' },
    detail: {
      vi: 'Phun hơi hydrogen peroxide (H2O2) vào bên trong hộp để tiêu diệt toàn bộ vi sinh vật trong môi trường áp suất dương nhẹ.',
      en: 'Hydrogen peroxide (H2O2) sterilizes the carton interior inside a slight sterile-air overpressure chamber.',
    },
  },
  {
    id: 'aseptic-drying',
    num: '6B',
    x: 54.0,
    y: 68.5,
    title: { vi: 'Sấy khí vô trùng (Drying)', en: 'Sterile hot-air drying' },
    stage: { vi: 'Vùng vô trùng B', en: 'Aseptic Zone B' },
    detail: {
      vi: 'Thổi khí nóng vô trùng qua nhiều trạm liên tiếp để làm bay hơi hoàn toàn lượng H2O2 còn sót lại bên trong vỏ hộp.',
      en: 'Heated sterile air blows through multiple stations to completely evaporate residual H2O2 inside the carton.',
    },
  },
  {
    id: 'aseptic-filling',
    num: '6C',
    x: 60.5,
    y: 58.0,
    title: { vi: 'Chiết rót 2 giai đoạn (Filling)', en: 'Two-stage aseptic filling' },
    stage: { vi: 'Vùng vô trùng C', en: 'Aseptic Zone C' },
    detail: {
      vi: 'Sản phẩm được rót vào hộp theo hai giai đoạn trong buồng vô trùng duy trì áp suất dương ngăn khí bên ngoài xâm nhập.',
      en: 'Product is filled into the carton in two stages under positive sterile-air pressure to prevent contamination.',
    },
  },
  {
    id: 'top-sealing',
    num: '7',
    x: 66.0,
    y: 66.5,
    title: { vi: 'Hàn đỉnh siêu âm (Ultrasonic sealing)', en: 'Ultrasonic top sealing' },
    stage: { vi: 'Hàn đỉnh', en: 'Top sealing' },
    detail: {
      vi: 'Phun hơi nước (hoặc nitơ tùy chọn) giảm khoảng trống đỉnh, sau đó ngàm siêu âm ép và hàn kín ngay phía trên mức sản phẩm.',
      en: 'Steam (or optional nitrogen) minimizes headspace before ultrasonic sealing tools fold and seal above fill level.',
    },
  },
  {
    id: 'top-forming',
    num: '8',
    x: 71.5,
    y: 59.5,
    title: { vi: 'Gia nhiệt & Gập tai đỉnh (Top forming)', en: 'Top forming station' },
    stage: { vi: 'Hoàn thiện đỉnh', en: 'Top forming' },
    detail: {
      vi: 'Khí nóng làm mềm lớp PE tại hai tai tam giác và cạnh hẹp, sau đó gập úp xuống và dán cố định sát thân hộp.',
      en: 'Hot air softens PE on the top triangles and narrow side before folding them downward and sealing onto the carton.',
    },
  },
  {
    id: 'discharge',
    num: '9',
    x: 78.5,
    y: 56.0,
    title: { vi: 'Đẩy ra băng tải (Discharge)', en: 'Ejector & discharge station' },
    stage: { vi: 'Đầu ra thành phẩm', en: 'Output' },
    detail: {
      vi: 'Hộp thành phẩm được đẩy khỏi ổ giữ, dựng đứng và chuyển lên băng tải đầu ra để đóng thùng hoặc gắn ống hút/nắp.',
      en: 'Finished cartons are ejected from pockets, stood upright, and transferred onto the off-conveyor.',
    },
  },
];

export const reproductionWorkflow: WorkflowNode[] = [
  {
    id: 'wf-preliminary',
    step: '01',
    actor: { vi: 'Khách hàng / Thiết kế', en: 'Graphic Artists / Customer' },
    title: { vi: 'Giai đoạn chuẩn bị thiết kế', en: 'Preliminary design phase' },
    detail: {
      vi: 'Xây dựng layout trên đúng keyline SIG, tách lớp riêng trong Photoshop/Illustrator (không flatten), ảnh tối thiểu 300 dpi.',
      en: 'Build artwork on official SIG keylines with unflattened layers, CMYK separations, and 300 dpi images.',
    },
  },
  {
    id: 'wf-design-order',
    step: '02',
    actor: { vi: 'Khách hàng → SIG', en: 'Customer → SIG' },
    title: { vi: 'Gửi đơn thiết kế (Doc-Nr. 10.F-SC 701)', en: 'Design order placed with SIG' },
    detail: {
      vi: 'Gửi file mở kèm font/vector, bản in màu tham chiếu, mẫu màu Pantone/C-Colour và phiếu Design Order Form 10.F-SC 701.',
      en: 'Submit open design files, fonts/paths, colour print-outs, checklist, and completed Design Order Form 10.F-SC 701.',
    },
  },
  {
    id: 'wf-repro-proof',
    step: '03',
    actor: { vi: 'Nhà chế bản (Repro)', en: 'Reproduction House' },
    title: { vi: 'Đặt lệnh chế bản & In thử Proof', en: 'Place reproduction order & request proof' },
    detail: {
      vi: 'Chuyển đổi không gian màu SIG, bù trapping (± 0.25 mm), giảm nét mã vạch 30 µm và xuất bản in thử Epsonproof.',
      en: 'Adapt to SIG colour space, apply trapping (± 0.25 mm), reduce barcode lines by 30 µm, and produce Epsonproof.',
    },
  },
  {
    id: 'wf-sig-proof-check',
    step: '04',
    actor: { vi: 'SIG Preprint', en: 'SIG Preprint Check' },
    title: { vi: 'SIG kiểm tra kỹ thuật Proof & Quality Box', en: 'Proof supplied to SIG for checking' },
    detail: {
      vi: 'Kiểm tra theo 8 hạng mục SIG Quality Box (trapping, vùng cấm in, đường hàn, mực 5%/18%, mã EAN). Nếu chưa đạt, quay lại vòng chỉnh sửa nội bộ.',
      en: 'Audited against the 8 SIG Quality Box rules. Rejected proofs return through the internal correction loop.',
    },
    loopNote: {
      vi: 'Nếu Không đạt → Vòng chỉnh sửa nội bộ (Internal correction loop)',
      en: 'If No → Internal correction loop',
    },
  },
  {
    id: 'wf-customer-review',
    step: '05',
    actor: { vi: 'Khách hàng duyệt', en: 'Customer Review' },
    title: { vi: 'Khách hàng xem Proof & Duyệt khắc trục', en: 'Customer reviews proof & approves engraving' },
    detail: {
      vi: 'Khách hàng đối chiếu nội dung, màu sắc và xác nhận cho phép khắc trục. Nếu cần chỉnh sửa thiết kế, quay lại bước đặt lại proof.',
      en: 'Customer validates layout/colours and signs engraving approval. Changes trigger the customer correction loop.',
    },
    loopNote: {
      vi: 'Nếu Không duyệt → Vòng chỉnh sửa khách hàng (Customer correction loop)',
      en: 'If No → Customer correction loop',
    },
  },
  {
    id: 'wf-pack-order',
    step: '06',
    actor: { vi: 'Đơn hàng bao bì', en: 'Packaging Order Gate' },
    title: { vi: 'Xác nhận Packaging Order đã đặt', en: 'Packaging Order is placed' },
    detail: {
      vi: 'Lịch sản xuất bao bì chỉ được kích hoạt đồng thời khi cả đơn đặt hàng bao bì và bản duyệt khắc trục đã hoàn tất.',
      en: 'Production scheduling requires both cylinder approval and a confirmed Packaging Order (otherwise inquire order).',
    },
  },
  {
    id: 'wf-cylinder-test',
    step: '07',
    actor: { vi: 'Xưởng khắc trục', en: 'Cylinder Engraver' },
    title: { vi: 'Khắc trục đồng & Gửi mẫu in thử Test Proof', en: 'Cylinder produced & test proof supplied' },
    detail: {
      vi: 'Khắc cơ điện tử kim cương (hoặc laser HQH/XT), mạ crôm, chạy test proof kiểm tra tràn mực 60% bằng kính soi tram.',
      en: 'Engrave and chrome-plate production cylinders, then supply press test proof (check 60% cell flooding with linen tester).',
    },
  },
  {
    id: 'wf-sig-cyl-approve',
    step: '08',
    actor: { vi: 'SIG → Nhà máy in', en: 'SIG → Packaging Production' },
    title: { vi: 'SIG phê duyệt trục & Đưa vào sản xuất', en: 'SIG approves cylinder → Packaging production' },
    detail: {
      vi: 'Sau khi SIG nghiệm thu test proof của trục in đạt chuẩn (hoặc chỉnh sửa trục trong vòng lặp nội bộ), dây chuyền in ống đồng chính thức sản xuất.',
      en: 'Once SIG approves the production cylinder test proof, rotogravure packaging production officially begins.',
    },
    loopNote: {
      vi: 'Nếu Không đạt → Vòng chỉnh sửa trục nội bộ',
      en: 'If No → Internal cylinder correction loop',
    },
  },
];
